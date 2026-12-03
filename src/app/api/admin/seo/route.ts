import { asc, desc, eq, ilike, or } from "drizzle-orm";
import { db } from "@/lib/db";
import { redirects, seoMetadata } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { boolean, integer, nullableText, safeHref, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/seo — metadata, redirects and the entity list. */
export async function GET(request: Request) {
  const guard = await requireAdmin("seo.view");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const search = (url.searchParams.get("search") ?? "").trim();

  const metadata = await db
    .select()
    .from(seoMetadata)
    .orderBy(desc(seoMetadata.updatedAt))
    .limit(500);

  const redirectRows = await db
    .select()
    .from(redirects)
    .orderBy(asc(redirects.fromPath))
    .limit(500);

  const filtered = search
    ? metadata.filter(
        (row) =>
          (row.slug ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (row.seoTitle ?? "").toLowerCase().includes(search.toLowerCase()) ||
          (row.metaDescription ?? "")
            .toLowerCase()
            .includes(search.toLowerCase()),
      )
    : metadata;

  return ok({
    metadata: filtered,
    redirects: redirectRows,
    total: metadata.length,
  });
}

/**
 * POST /api/admin/seo — create or update the metadata for one entity.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin("seo.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    entityType?: unknown;
    entityId?: unknown;
    slug?: unknown;
    seoTitle?: unknown;
    metaDescription?: unknown;
    focusKeyword?: unknown;
    canonicalUrl?: unknown;
    ogTitle?: unknown;
    ogDescription?: unknown;
    ogImage?: unknown;
    noindex?: unknown;
    schemaType?: unknown;
  };

  const entityType = text(payload.entityType, 40);
  if (!entityType) return fail("Choose what this metadata belongs to.", 400);

  const entityId = integer(payload.entityId);
  const slug = text(payload.slug, 200);

  const values = {
    entityType,
    entityId: entityId ?? null,
    slug: slug ?? null,
    seoTitle: nullableText(payload.seoTitle, 200),
    metaDescription: nullableText(payload.metaDescription, 500),
    focusKeyword: nullableText(payload.focusKeyword, 120),
    canonicalUrl: safeHref(payload.canonicalUrl),
    ogTitle: nullableText(payload.ogTitle, 200),
    ogDescription: nullableText(payload.ogDescription, 500),
    ogImage: safeHref(payload.ogImage),
    noindex: boolean(payload.noindex) ?? false,
    schemaType: nullableText(payload.schemaType, 60),
    updatedAt: new Date(),
  };

  const existing = entityId
    ? await db
        .select({ id: seoMetadata.id })
        .from(seoMetadata)
        .where(
          or(
            eq(seoMetadata.entityId, entityId),
            slug ? eq(seoMetadata.slug, slug) : undefined,
          ),
        )
        .limit(1)
    : [];

  const saved = existing.length
    ? (
        await db
          .update(seoMetadata)
          .set(values)
          .where(eq(seoMetadata.id, existing[0].id))
          .returning()
      )[0]
    : (
        await db.insert(seoMetadata).values(values).returning()
      )[0];

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated SEO metadata",
    module: "seo",
    entity: "seo_metadata",
    entityId: String(saved.id),
    detail: slug ?? entityType,
  });

  return ok({ metadata: saved });
}

/**
 * DELETE /api/admin/seo — remove a metadata record.
 */
export async function DELETE(request: Request) {
  const guard = await requireAdmin("seo.edit");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const id = integer(url.searchParams.get("id"));
  if (!id) return fail("That metadata record could not be found.", 404);

  await db.delete(seoMetadata).where(eq(seoMetadata.id, id));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted SEO metadata",
    module: "seo",
    entity: "seo_metadata",
    entityId: String(id),
  });

  return ok({ deleted: true });
}
