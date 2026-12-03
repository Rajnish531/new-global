import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsServices } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published", "archived"] as const;

/** PATCH /api/admin/services/[id] — update a service. */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("services.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const serviceId = Number(id);
  if (!Number.isInteger(serviceId)) return fail("That service was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(cmsServices)
    .where(eq(cmsServices.id, serviceId))
    .limit(1);
  const service = existing[0];
  if (!service) return fail("That service was not found.", 404);

  const updates: Partial<typeof cmsServices.$inferInsert> = {
    updatedAt: new Date(),
  };

  if (payload.name !== undefined) {
    const name = text(payload.name, 200);
    if (!name) return fail("Give the service a name.", 400);
    updates.name = name;
  }

  if (payload.slug !== undefined) {
    const slug = slugify(String(payload.slug));
    if (!slug) return fail("That service address is not valid.", 400);
    const clash = await db
      .select({ id: cmsServices.id })
      .from(cmsServices)
      .where(eq(cmsServices.slug, slug));
    if (clash.some((row) => row.id !== serviceId)) {
      return fail("Another service already uses that address.", 409);
    }
    updates.slug = slug;
  }

  const simple = [
    "navLabel",
    "short",
    "tagline",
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
    const value = text(payload[key], key === "short" ? 600 : 2000);
    (updates as Record<string, unknown>)[key] = value ?? null;
  }

  if (payload.status !== undefined) {
    if (!STATUSES.includes(payload.status as never)) {
      return fail("Choose a valid status.", 400);
    }
    updates.status = payload.status as (typeof STATUSES)[number];
    if (payload.status === "published" && !service.publishedAt) {
      updates.publishedAt = new Date();
    }
  }

  if (payload.displayOrder !== undefined) {
    const order = Number(payload.displayOrder);
    if (Number.isFinite(order)) updates.displayOrder = Math.round(order);
  }

  const [updated] = await db
    .update(cmsServices)
    .set(updates)
    .where(eq(cmsServices.id, serviceId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated a service",
    module: "services",
    entity: "service",
    entityId: serviceId,
    detail: updated.name,
  });

  return ok({ service: updated });
}

/** DELETE /api/admin/services/[id] — remove a service. */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("services.publish");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const serviceId = Number(id);
  if (!Number.isInteger(serviceId)) return fail("That service was not found.", 404);

  const existing = await db
    .select()
    .from(cmsServices)
    .where(eq(cmsServices.id, serviceId))
    .limit(1);
  const service = existing[0];
  if (!service) return fail("That service was not found.", 404);

  await db.delete(cmsServices).where(eq(cmsServices.id, serviceId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted a service",
    module: "services",
    entity: "service",
    entityId: serviceId,
    detail: service.name,
  });

  return ok({ deleted: true });
}
