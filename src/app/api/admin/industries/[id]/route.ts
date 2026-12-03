import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsIndustries } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published", "archived"] as const;

/** PATCH /api/admin/industries/[id] */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("industries.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const industryId = Number(id);
  if (!Number.isInteger(industryId)) {
    return fail("That industry was not found.", 404);
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(cmsIndustries)
    .where(eq(cmsIndustries.id, industryId))
    .limit(1);
  const industry = existing[0];
  if (!industry) return fail("That industry was not found.", 404);

  const updates: Partial<typeof cmsIndustries.$inferInsert> = {
    updatedAt: new Date(),
  };

  if (payload.name !== undefined) {
    const name = text(payload.name, 200);
    if (!name) return fail("Give the industry a name.", 400);
    updates.name = name;
  }

  if (payload.slug !== undefined) {
    const slug = slugify(String(payload.slug));
    if (!slug) return fail("That industry address is not valid.", 400);
    const clash = await db
      .select({ id: cmsIndustries.id })
      .from(cmsIndustries)
      .where(eq(cmsIndustries.slug, slug));
    if (clash.some((row) => row.id !== industryId)) {
      return fail("Another industry already uses that address.", 409);
    }
    updates.slug = slug;
  }

  const simple = [
    "sector",
    "summary",
    "heroTitle",
    "heroIntro",
    "image",
    "imageAlt",
    "accent",
    "seoTitle",
    "seoDescription",
    "focusKeyword",
  ] as const;

  for (const key of simple) {
    if (payload[key] === undefined) continue;
    const value = text(payload[key], 2000);
    (updates as Record<string, unknown>)[key] = value ?? null;
  }

  if (payload.status !== undefined) {
    if (!STATUSES.includes(payload.status as never)) {
      return fail("Choose a valid status.", 400);
    }
    updates.status = payload.status as (typeof STATUSES)[number];
    if (payload.status === "published" && !industry.publishedAt) {
      updates.publishedAt = new Date();
    }
  }

  if (payload.displayOrder !== undefined) {
    const order = Number(payload.displayOrder);
    if (Number.isFinite(order)) updates.displayOrder = Math.round(order);
  }

  const [updated] = await db
    .update(cmsIndustries)
    .set(updates)
    .where(eq(cmsIndustries.id, industryId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated an industry page",
    module: "industries",
    entity: "industry",
    entityId: industryId,
    detail: updated.name,
  });

  return ok({ industry: updated });
}

/** DELETE /api/admin/industries/[id] */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("industries.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const industryId = Number(id);
  if (!Number.isInteger(industryId)) {
    return fail("That industry was not found.", 404);
  }

  const existing = await db
    .select()
    .from(cmsIndustries)
    .where(eq(cmsIndustries.id, industryId))
    .limit(1);
  const industry = existing[0];
  if (!industry) return fail("That industry was not found.", 404);

  await db.delete(cmsIndustries).where(eq(cmsIndustries.id, industryId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted an industry page",
    module: "industries",
    entity: "industry",
    entityId: industryId,
    detail: industry.name,
  });

  return ok({ deleted: true });
}
