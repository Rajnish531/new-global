import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { portfolioProjects } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published", "archived"] as const;
const KINDS = ["client", "internal", "concept"] as const;

/** PATCH /api/admin/projects/[id] */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("portfolio.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId)) {
    return fail("That project was not found.", 404);
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(portfolioProjects)
    .where(eq(portfolioProjects.id, projectId))
    .limit(1);
  const project = existing[0];
  if (!project) return fail("That project was not found.", 404);

  const updates: Partial<typeof portfolioProjects.$inferInsert> = {
    updatedAt: new Date(),
  };

  if (payload.name !== undefined) {
    const name = text(payload.name, 200);
    if (!name) return fail("Give the project a name.", 400);
    updates.name = name;
  }

  if (payload.slug !== undefined) {
    const slug = slugify(String(payload.slug));
    if (!slug) return fail("That project address is not valid.", 400);
    const clash = await db
      .select({ id: portfolioProjects.id })
      .from(portfolioProjects)
      .where(eq(portfolioProjects.slug, slug));
    if (clash.some((row) => row.id !== projectId)) {
      return fail("Another project already uses that address.", 409);
    }
    updates.slug = slug;
  }

  if (payload.kind !== undefined) {
    if (!KINDS.includes(payload.kind as never)) {
      return fail(
        "Choose whether this is client work, an internal product or a concept demonstration.",
        400,
      );
    }
    updates.kind = payload.kind as (typeof KINDS)[number];
  }

  const simple = [
    "kindLabel",
    "kindNote",
    "sector",
    "accent",
    "summary",
    "image",
    "imageAlt",
    "challenge",
    "solution",
    "outcome",
    "outcomeNote",
    "projectUrl",
    "seoTitle",
    "seoDescription",
    "focusKeyword",
  ] as const;

  for (const key of simple) {
    if (payload[key] === undefined) continue;
    const value = text(payload[key], 6000);
    (updates as Record<string, unknown>)[key] = value ?? null;
  }

  if (payload.status !== undefined) {
    if (!STATUSES.includes(payload.status as never)) {
      return fail("Choose a valid status.", 400);
    }
    updates.status = payload.status as (typeof STATUSES)[number];
    if (payload.status === "published" && !project.publishedAt) {
      updates.publishedAt = new Date();
    }
  }

  if (payload.featured !== undefined) {
    updates.featured = payload.featured === true;
  }

  if (payload.displayOrder !== undefined) {
    const order = Number(payload.displayOrder);
    if (Number.isFinite(order)) updates.displayOrder = Math.round(order);
  }

  const [updated] = await db
    .update(portfolioProjects)
    .set(updates)
    .where(eq(portfolioProjects.id, projectId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated a portfolio project",
    module: "portfolio",
    entity: "project",
    entityId: projectId,
    detail: updated.name,
  });

  return ok({ project: updated });
}

/** DELETE /api/admin/projects/[id] */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("portfolio.publish");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId)) {
    return fail("That project was not found.", 404);
  }

  const existing = await db
    .select()
    .from(portfolioProjects)
    .where(eq(portfolioProjects.id, projectId))
    .limit(1);
  const project = existing[0];
  if (!project) return fail("That project was not found.", 404);

  await db.delete(portfolioProjects).where(eq(portfolioProjects.id, projectId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted a portfolio project",
    module: "portfolio",
    entity: "project",
    entityId: projectId,
    detail: project.name,
  });

  return ok({ deleted: true });
}
