import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsTestimonials } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text, safeHref } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = ["draft", "published"] as const;

/** GET /api/admin/testimonials */
export async function GET() {
  const guard = await requireAdmin("testimonials.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(cmsTestimonials)
    .orderBy(asc(cmsTestimonials.displayOrder));

  return ok({ testimonials: rows });
}

/**
 * POST /api/admin/testimonials
 *
 * A new testimonial always starts as a draft and unapproved. It only reaches
 * the public site once somebody marks it approved — that is the point where
 * the written permission is confirmed.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin("testimonials.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const quote = text(payload.quote, 3000);
  const name = text(payload.name, 160);
  if (!quote) return fail("Write the client's words.", 400);
  if (!name) return fail("Enter the client's name.", 400);

  const count = await db.select().from(cmsTestimonials);

  const [created] = await db
    .insert(cmsTestimonials)
    .values({
      quote,
      name,
      role: text(payload.role, 160) ?? null,
      company: text(payload.company, 160) ?? null,
      country: text(payload.country, 120) ?? null,
      service: text(payload.service, 160) ?? null,
      image: safeHref(payload.image) ?? null,
      approved: payload.approved === true,
      status:
        STATUSES.includes(payload.status as never) &&
        payload.approved === true
          ? (payload.status as (typeof STATUSES)[number])
          : "draft",
      displayOrder: count.length,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Added a testimonial",
    module: "testimonials",
    entity: "testimonial",
    entityId: created.id,
    detail: name,
  });

  return ok({ testimonial: created });
}
