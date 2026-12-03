import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { pageSections, pages } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { plainText } from "@/lib/admin/fields";
import {
  isBlockType,
  sanitiseContent,
  sanitiseSettings,
} from "../../route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/pages/[id]/sections
 * POST /api/admin/pages/[id]/sections — add a block.
 * PATCH /api/admin/pages/[id]/sections — update, reorder, hide or show blocks.
 */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const sections = await db
    .select()
    .from(pageSections)
    .where(eq(pageSections.pageId, pageId))
    .orderBy(asc(pageSections.sortOrder));

  return ok({ sections });
}

export async function POST(request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  if (!isBlockType(payload.blockType)) {
    return fail("That block type is not available.", 400);
  }

  const page = await db
    .select({ id: pages.id })
    .from(pages)
    .where(eq(pages.id, pageId))
    .limit(1);
  if (!page.length) return fail("That page was not found.", 404);

  const nextOrder = await db
    .select({ value: sql<number>`coalesce(max(${pageSections.sortOrder}), -1) + 1` })
    .from(pageSections)
    .where(eq(pageSections.pageId, pageId));

  const [created] = await db
    .insert(pageSections)
    .values({
      pageId,
      blockType: payload.blockType,
      title: plainText(payload.title, 240) ?? null,
      subtitle: plainText(payload.subtitle, 2000) ?? null,
      content: sanitiseContent(payload.content),
      settings: sanitiseSettings(payload.settings),
      isVisible: payload.isVisible !== false,
      sortOrder: nextOrder[0]?.value ?? 0,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Added a page block",
    module: "pages",
    entity: "section",
    entityId: created.id,
    detail: payload.blockType,
  });

  return ok({ section: created });
}

export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  if (payload.order && Array.isArray(payload.order)) {
    const order = (payload.order as unknown[]).filter(
      (value): value is number =>
        typeof value === "number" && Number.isInteger(value) && value > 0,
    );
    for (const [index, sectionId] of order.entries()) {
      await db
        .update(pageSections)
        .set({ sortOrder: index, updatedAt: new Date() })
        .where(
          and(eq(pageSections.id, sectionId), eq(pageSections.pageId, pageId)),
        );
    }
    await logActivity({
      userId: guard.user.id,
      userEmail: guard.user.email,
      action: "Reordered page blocks",
      module: "pages",
      entity: "page",
      entityId: pageId,
    });
    return ok({ reordered: true });
  }

  const sectionId = Number(payload.sectionId);
  if (!Number.isInteger(sectionId)) {
    return fail("Choose a block to update.", 400);
  }

  const existing = await db
    .select()
    .from(pageSections)
    .where(and(eq(pageSections.id, sectionId), eq(pageSections.pageId, pageId)))
    .limit(1);
  const section = existing[0];
  if (!section) return fail("That block was not found on this page.", 404);

  const updates: Partial<typeof pageSections.$inferInsert> = {
    updatedAt: new Date(),
  };

  if (payload.blockType !== undefined) {
    if (!isBlockType(payload.blockType)) {
      return fail("That block type is not available.", 400);
    }
    updates.blockType = payload.blockType;
  }
  if (typeof payload.title === "string") {
    updates.title = plainText(payload.title, 240) ?? null;
  }
  if (typeof payload.subtitle === "string") {
    updates.subtitle = plainText(payload.subtitle, 2000) ?? null;
  }
  if (payload.content !== undefined) {
    updates.content = sanitiseContent(payload.content);
  }
  if (payload.settings !== undefined) {
    updates.settings = sanitiseSettings(payload.settings);
  }
  if (typeof payload.isVisible === "boolean") {
    updates.isVisible = payload.isVisible;
  }

  const [updated] = await db
    .update(pageSections)
    .set(updates)
    .where(eq(pageSections.id, sectionId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated a page block",
    module: "pages",
    entity: "section",
    entityId: sectionId,
  });

  return ok({ section: updated });
}

export async function DELETE(request: Request, context: RouteContext) {
  const guard = await requireAdmin("pages.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const pageId = Number(id);
  if (!Number.isInteger(pageId)) return fail("That page was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const sectionId = Number((body.value as { sectionId?: unknown }).sectionId);
  if (!Number.isInteger(sectionId)) {
    return fail("Choose a block to remove.", 400);
  }

  const existing = await db
    .select()
    .from(pageSections)
    .where(and(eq(pageSections.id, sectionId), eq(pageSections.pageId, pageId)))
    .limit(1);
  if (!existing.length) {
    return fail("That block was not found on this page.", 404);
  }

  await db.delete(pageSections).where(eq(pageSections.id, sectionId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Removed a page block",
    module: "pages",
    entity: "section",
    entityId: sectionId,
  });

  return ok({ deleted: true });
}
