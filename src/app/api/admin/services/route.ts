import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsServices } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text, safeHref } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = ["draft", "published", "archived"] as const;

/** GET /api/admin/services — every service, published or not. */
export async function GET() {
  const guard = await requireAdmin("services.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(cmsServices)
    .orderBy(asc(cmsServices.displayOrder));

  return ok({ services: rows });
}

/** POST /api/admin/services — create a service. */
export async function POST(request: Request) {
  const guard = await requireAdmin("services.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const name = text(payload.name, 200);
  if (!name) return fail("Give the service a name.", 400);

  const slug = slugify(String(payload.slug ?? name));
  if (!slug) return fail("That service address is not valid.", 400);

  const existing = await db
    .select({ id: cmsServices.id })
    .from(cmsServices)
    .where(eq(cmsServices.slug, slug))
    .limit(1);
  if (existing.length) {
    return fail("A service already uses that address.", 409);
  }

  const maxOrder = await db
    .select()
    .from(cmsServices)
    .orderBy(asc(cmsServices.displayOrder));

  const [created] = await db
    .insert(cmsServices)
    .values({
      slug,
      name,
      navLabel: text(payload.navLabel, 200) ?? name,
      short: text(payload.short, 600) ?? null,
      tagline: text(payload.tagline, 240) ?? null,
      heroTitle: text(payload.heroTitle, 240) ?? name,
      heroIntro: text(payload.heroIntro, 2000) ?? null,
      image: safeHref(payload.image) ?? null,
      imageAlt: text(payload.imageAlt, 300) ?? null,
      accent: text(payload.accent, 24) ?? "blue",
      seoTitle: text(payload.seoTitle, 200) ?? null,
      seoDescription: text(payload.seoDescription, 500) ?? null,
      focusKeyword: text(payload.focusKeyword, 120) ?? null,
      status: STATUSES.includes(payload.status as never)
        ? (payload.status as (typeof STATUSES)[number])
        : "draft",
      displayOrder: maxOrder.length,
      publishedAt: new Date(),
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created a service",
    module: "services",
    entity: "service",
    entityId: created.id,
    detail: name,
  });

  return ok({ service: created });
}
