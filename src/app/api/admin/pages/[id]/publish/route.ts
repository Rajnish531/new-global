import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { pageRevisions, pages, pageSections } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published", "scheduled", "archived"] as const;
type Status = (typeof STATUSES)[number];

/** GET /api/admin/pages/[id]/publish — current publishing state. */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const page = await db
    .select({
      id: pages.id,
      slug: pages.slug,
      title: pages.title,
      status: pages.status,
      publishedAt: pages.publishedAt,
      scheduledAt: pages.scheduledAt,
    })
    .from(pages)
    .where(eq(pages.id, pageId))
    .limit(1);

  if (!page.length) return fail("That page was not found.", 404);
  return ok({ page: page[0] });
}

/**
 * POST /api/admin/pages/[id]/publish
 *
 * Publish, unpublish, schedule or archive a page. A snapshot of the current
 * content is stored first so the change can always be rolled back.
 */
export async function POST(request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.publish");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as { status?: unknown; scheduledAt?: unknown };

  const status = String(payload.status ?? "") as Status;
  if (!STATUSES.includes(status)) {
    return fail("Choose a valid publishing status.", 400);
  }

  const existing = await db
    .select()
    .from(pages)
    .where(eq(pages.id, pageId))
    .limit(1);
  const page = existing[0];
  if (!page) return fail("That page was not found.", 404);

  let scheduledAt: Date | null = null;
  if (status === "scheduled") {
    scheduledAt = new Date(String(payload.scheduledAt ?? ""));
    if (Number.isNaN(scheduledAt.getTime())) {
      return fail("Choose a valid date and time for publishing.", 400);
    }
    if (scheduledAt.getTime() <= Date.now()) {
      return fail("Choose a publishing time in the future.", 400);
    }
  }

  // Save a revision before the status changes so it can be restored.
  const sections = await db
    .select()
    .from(pageSections)
    .where(eq(pageSections.pageId, pageId));

  const latest = await db
    .select({ version: pageRevisions.version })
    .from(pageRevisions)
    .where(eq(pageRevisions.pageId, pageId))
    .orderBy(desc(pageRevisions.version))
    .limit(1);

  await db.insert(pageRevisions).values({
    pageId,
    version: (latest[0]?.version ?? 0) + 1,
    label: `Before ${status}`,
    snapshot: {
      page: {
        title: page.title,
        slug: page.slug,
        status: page.status,
        seoTitle: page.seoTitle,
        seoDescription: page.seoDescription,
        focusKeyword: page.focusKeyword,
        ogImage: page.ogImage,
        canonicalUrl: page.canonicalUrl,
        noindex: page.noindex,
      },
      sections,
    },
    createdBy: guard.user.id,
    createdByEmail: guard.user.email,
  });

  const [updated] = await db
    .update(pages)
    .set({
      status,
      scheduledAt,
      publishedAt:
        status === "published" ? (page.publishedAt ?? new Date()) : page.publishedAt,
      updatedAt: new Date(),
      updatedBy: guard.user.id,
    })
    .where(eq(pages.id, pageId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: `Set page status to ${status}`,
    module: "pages",
    entity: "page",
    entityId: pageId,
    detail: page.title,
  });

  return ok({ page: updated });
}

/**
 * POST /api/admin/pages/[id]/publish — restore a saved revision.
 * The body must include a revisionId.
 */
export async function PUT(request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.revisions");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const revisionId = Number((body.value as { revisionId?: unknown }).revisionId);
  if (!Number.isInteger(revisionId)) {
    return fail("Choose a version to restore.", 400);
  }

  const rows = await db
    .select()
    .from(pageRevisions)
    .where(and(eq(pageRevisions.id, revisionId), eq(pageRevisions.pageId, pageId)))
    .limit(1);
  const revision = rows[0];
  if (!revision) return fail("That version was not found.", 404);

  const snapshot = revision.snapshot as {
    page?: Partial<typeof pages.$inferInsert>;
    sections?: (typeof pageSections.$inferSelect)[];
  };

  if (snapshot.page) {
    await db
      .update(pages)
      .set({ ...snapshot.page, updatedAt: new Date(), updatedBy: guard.user.id })
      .where(eq(pages.id, pageId));
  }

  if (Array.isArray(snapshot.sections)) {
    await db.delete(pageSections).where(eq(pageSections.pageId, pageId));
    if (snapshot.sections.length) {
      await db.insert(pageSections).values(
        snapshot.sections.map((section) => ({
          pageId,
          blockType: section.blockType,
          title: section.title,
          subtitle: section.subtitle,
          content: section.content ?? {},
          settings: section.settings ?? {},
          isVisible: section.isVisible,
          sortOrder: section.sortOrder,
        })),
      );
    }
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Restored a page version",
    module: "pages",
    entity: "page",
    entityId: pageId,
    detail: `Version ${revision.version}`,
  });

  return ok({ restored: true });
}
