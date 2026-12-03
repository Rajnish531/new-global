import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { pageRevisions, pages, pageSections } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { plainText } from "@/lib/admin/fields";
import {
  isBlockType,
  normaliseSlug,
  sanitiseContent,
  sanitiseSettings,
} from "../route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

/** GET /api/admin/pages/[id] — a single page with its sections. */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const rows = await db
    .select()
    .from(pages)
    .where(eq(pages.id, pageId))
    .limit(1);
  const page = rows[0];
  if (!page) return fail("That page was not found.", 404);

  const sections = await db
    .select()
    .from(pageSections)
    .where(eq(pageSections.pageId, pageId))
    .orderBy(asc(pageSections.sortOrder));

  const revisions = await db
    .select({
      id: pageRevisions.id,
      version: pageRevisions.version,
      label: pageRevisions.label,
      createdByEmail: pageRevisions.createdByEmail,
      createdAt: pageRevisions.createdAt,
    })
    .from(pageRevisions)
    .where(eq(pageRevisions.pageId, pageId))
    .orderBy(desc(pageRevisions.version))
    .limit(20);

  return ok({ page, sections, revisions });
}

/** PATCH /api/admin/pages/[id] — update page settings and SEO. */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(pages)
    .where(eq(pages.id, pageId))
    .limit(1);
  const page = existing[0];
  if (!page) return fail("That page was not found.", 404);

  const updates: Partial<typeof pages.$inferInsert> = {
    updatedAt: new Date(),
    updatedBy: guard.user.id,
  };

  if (typeof payload.title === "string" && payload.title.trim()) {
    updates.title = plainText(payload.title, 200) ?? updates.title;
  }

  if (typeof payload.slug === "string") {
    const slug = normaliseSlug(payload.slug);
    if (!slug) return fail("That page address is not valid.", 400);
    const clash = await db
      .select({ id: pages.id })
      .from(pages)
      .where(and(eq(pages.slug, slug), eq(pages.id, pageId)));
    if (clash.length) {
      return fail("Another page already uses that address.", 409);
    }
    updates.slug = slug;
  }

  if (typeof payload.pageType === "string") {
    updates.pageType = payload.pageType.slice(0, 40);
  }
  if (typeof payload.template === "string") {
    updates.template = payload.template.slice(0, 64);
  }
  if (typeof payload.seoTitle === "string") {
    updates.seoTitle = plainText(payload.seoTitle, 200) ?? null;
  }
  if (typeof payload.seoDescription === "string") {
    updates.seoDescription = plainText(payload.seoDescription, 500) ?? null;
  }
  if (typeof payload.focusKeyword === "string") {
    updates.focusKeyword = plainText(payload.focusKeyword, 120) ?? null;
  }
  if (typeof payload.ogImage === "string") {
    updates.ogImage = payload.ogImage.slice(0, 600) || null;
  }
  if (typeof payload.canonicalUrl === "string") {
    updates.canonicalUrl = payload.canonicalUrl.slice(0, 600) || null;
  }
  if (typeof payload.noindex === "boolean") {
    updates.noindex = payload.noindex;
  }
  if (typeof payload.displayOrder === "number") {
    updates.displayOrder = Math.round(payload.displayOrder);
  }

  const [updated] = await db
    .update(pages)
    .set(updates)
    .where(eq(pages.id, pageId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated page settings",
    module: "pages",
    entity: "page",
    entityId: pageId,
    detail: String(payload.title ?? page.title),
  });

  return ok({ page: updated });
}

/** DELETE /api/admin/pages/[id] — remove a non-system page. */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.publish");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const existing = await db
    .select()
    .from(pages)
    .where(eq(pages.id, pageId))
    .limit(1);
  const page = existing[0];
  if (!page) return fail("That page was not found.", 404);

  if (page.isSystem) {
    return fail(
      "Built-in pages cannot be deleted. Archive it instead so the address keeps working.",
      409,
    );
  }

  await db.delete(pages).where(eq(pages.id, pageId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted page",
    module: "pages",
    entity: "page",
    entityId: pageId,
    detail: page.title,
  });

  return ok({ deleted: true });
}
