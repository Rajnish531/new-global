import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsTestimonials } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published"] as const;

/**
 * PATCH /api/admin/testimonials/[id]
 *
 * Approval and publishing are treated as one decision, so a testimonial can
 * never be published while it is still unapproved.
 */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("testimonials.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const testimonialId = Number(id);
  if (!Number.isInteger(testimonialId)) {
    return fail("That testimonial was not found.", 404);
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(cmsTestimonials)
    .where(eq(cmsTestimonials.id, testimonialId))
    .limit(1);
  const testimonial = existing[0];
  if (!testimonial) return fail("That testimonial was not found.", 404);

  const updates: Partial<typeof cmsTestimonials.$inferInsert> = {
    updatedAt: new Date(),
  };

  if (payload.quote !== undefined) {
    const quote = text(payload.quote, 3000);
    if (!quote) return fail("Write the client's words.", 400);
    updates.quote = quote;
  }

  for (const key of ["name", "role", "company", "country", "service", "image"] as const) {
    if (payload[key] === undefined) continue;
    const value = text(payload[key], 600);
    (updates as Record<string, unknown>)[key] = value ?? null;
  }

  if (payload.approved !== undefined) {
    updates.approved = payload.approved === true;
    if (payload.approved !== true) {
      // Removing approval also removes it from the public site.
      updates.status = "draft";
    }
  }

  if (payload.status !== undefined) {
    if (!STATUSES.includes(payload.status as never)) {
      return fail("Choose a valid status.", 400);
    }
    const status = payload.status as (typeof STATUSES)[number];
    if (status === "published" && !testimonial.approved && payload.approved !== true) {
      return fail(
        "Mark this testimonial as approved before publishing it.",
        400,
      );
    }
    updates.status = status;
  }

  if (payload.displayOrder !== undefined) {
    const order = Number(payload.displayOrder);
    if (Number.isFinite(order)) updates.displayOrder = Math.round(order);
  }

  const [updated] = await db
    .update(cmsTestimonials)
    .set(updates)
    .where(eq(cmsTestimonials.id, testimonialId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: updates.approved === true
      ? "Approved a testimonial for publication"
      : "Updated a testimonial",
    module: "testimonials",
    entity: "testimonial",
    entityId: testimonialId,
    detail: updated.name,
  });

  return ok({ testimonial: updated });
}

/** DELETE /api/admin/testimonials/[id] */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("testimonials.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const testimonialId = Number(id);
  if (!Number.isInteger(testimonialId)) {
    return fail("That testimonial was not found.", 404);
  }

  const existing = await db
    .select()
    .from(cmsTestimonials)
    .where(eq(cmsTestimonials.id, testimonialId))
    .limit(1);
  const testimonial = existing[0];
  if (!testimonial) return fail("That testimonial was not found.", 404);

  await db.delete(cmsTestimonials).where(eq(cmsTestimonials.id, testimonialId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted a testimonial",
    module: "testimonials",
    entity: "testimonial",
    entityId: testimonialId,
    detail: testimonial.name,
  });

  return ok({ deleted: true });
}
