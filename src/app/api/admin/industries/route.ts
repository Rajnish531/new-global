import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsIndustries } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text, safeHref } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = ["draft", "published", "archived"] as const;

/** GET /api/admin/industries */
export async function GET() {
  const guard = await requireAdmin("industries.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(cmsIndustries)
    .orderBy(asc(cmsIndustries.displayOrder));

  return ok({ industries: rows });
}

/** POST /api/admin/industries */
export async function POST(request: Request) {
  const guard = await requireAdmin("industries.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const name = text(payload.name, 200);
  if (!name) return fail("Give the industry a name.", 400);

  const slug = slugify(String(payload.slug ?? name));
  if (!slug) return fail("That industry address is not valid.", 400);

  const existing = await db
    .select({ id: cmsIndustries.id })
    .from(cmsIndustries)
    .where(eq(cmsIndustries.slug, slug))
    .limit(1);
  if (existing.length) {
    return fail("An industry already uses that address.", 409);
  }

  const count = await db.select().from(cmsIndustries);

  const [created] = await db
    .insert(cmsIndustries)
    .values({
      slug,
      name,
      sector: text(payload.sector, 200) ?? null,
      summary: text(payload.summary, 2000) ?? null,
      heroTitle: text(payload.heroTitle, 240) ?? null,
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
      displayOrder: count.length,
      publishedAt: new Date(),
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created an industry page",
    module: "industries",
    entity: "industry",
    entityId: created.id,
    detail: name,
  });

  return ok({ industry: created });
}
