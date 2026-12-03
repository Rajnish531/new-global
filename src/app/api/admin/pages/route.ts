import { and, asc, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { pageRevisions, pages, pageSections } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import {
  BACKGROUNDS,
  BLOCK_TYPES,
  LAYOUTS,
  isBackground,
  isBlockType,
  isLayout,
  type BlockType,
} from "@/lib/admin/block-types";
import { logActivity } from "@/lib/admin/session";
import { plainText, safeHref } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export { isBlockType, isLayout, isBackground };
export type { BlockType };
export { BLOCK_TYPES, LAYOUTS, BACKGROUNDS };

/** Sanitise the settings object so no raw CSS or script can be stored. */
export function sanitiseSettings(input: unknown): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!input || typeof input !== "object") return result;
  const settings = input as Record<string, unknown>;

  if (isLayout(settings.layout)) result.layout = settings.layout;
  if (isBackground(settings.background)) result.background = settings.background;
  if (isLength(settings.width)) result.width = settings.width;
  if (isLength(settings.padding)) result.padding = settings.padding;
  const eyebrow = plainText(settings.eyebrow, 120);
  if (eyebrow) result.eyebrow = eyebrow;
  if (
    typeof settings.ctaStyle === "string" &&
    ["solid", "outline", "ghost"].includes(settings.ctaStyle)
  ) {
    result.ctaStyle = settings.ctaStyle;
  }
  if (typeof settings.columns === "number" && settings.columns >= 1 && settings.columns <= 4) {
    result.columns = Math.round(settings.columns);
  }
  return result;
}

/**
 * A size value the owner may choose.
 *
 * Only a plain measurement or a small keyword is allowed, so a setting can
 * never carry a fragment of raw CSS.
 */
function isLength(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 20) return false;
  return /^(auto|none|full|half|narrow|wide|content|0|[0-9]{1,3}(%|px|rem|em))$/.test(
    value.trim(),
  );
}

/** Sanitise block content. Only known text and structure survives. */
export function sanitiseContent(input: unknown): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (!input || typeof input !== "object") return result;
  const content = input as Record<string, unknown>;

  const writing = (value: unknown, max = 4000) => plainText(value, max);

  const assign = (key: string, value: string | undefined) => {
    if (value !== undefined) result[key] = value;
  };

  assign("body", writing(content.body, 20000));
  assign("source", writing(content.source, 200));
  assign("heading", writing(content.heading, 300));
  assign("text", writing(content.text, 6000));
  assign("imageAlt", writing(content.imageAlt, 300));
  assign("linkLabel", writing(content.linkLabel, 120));
  assign("ctaLabel", writing(content.ctaLabel, 120));

  // Links and images must be addresses the site can safely follow. Anything
  // else, such as a javascript: link, is left out altogether.
  assign("image", safeHref(content.image) ?? undefined);
  assign("linkHref", safeHref(content.linkHref) ?? undefined);
  assign("ctaHref", safeHref(content.ctaHref) ?? undefined);

  if (Array.isArray(content.items)) {
    const items = content.items
      .slice(0, 24)
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const entry = item as Record<string, unknown>;
        return {
          title: writing(entry.title, 200) ?? "",
          description: writing(entry.description, 1500) ?? "",
          icon: writing(entry.icon, 60) ?? "",
          image: safeHref(entry.image) ?? "",
          imageAlt: writing(entry.imageAlt, 300) ?? "",
          value: writing(entry.value, 120) ?? "",
          label: writing(entry.label, 200) ?? "",
          href: safeHref(entry.href) ?? "",
        };
      })
      .filter(Boolean);
    if (items.length) result.items = items;
  }

  return result;
}

/** GET /api/admin/pages — list pages. */
export async function GET() {
  const guard = await requireAdmin("pages.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select({
      id: pages.id,
      slug: pages.slug,
      title: pages.title,
      pageType: pages.pageType,
      status: pages.status,
      isSystem: pages.isSystem,
      template: pages.template,
      seoTitle: pages.seoTitle,
      seoDescription: pages.seoDescription,
      focusKeyword: pages.focusKeyword,
      noindex: pages.noindex,
      publishedAt: pages.publishedAt,
      scheduledAt: pages.scheduledAt,
      updatedAt: pages.updatedAt,
      sectionCount: sql<number>`(
        select count(*)::int from ${pageSections}
        where ${pageSections.pageId} = ${pages.id}
      )`,
    })
    .from(pages)
    .orderBy(asc(pages.displayOrder ?? pages.id));

  return ok({ pages: rows });
}

/** POST /api/admin/pages — create a page. */
export async function POST(request: Request) {
  const guard = await requireAdmin("pages.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);

  const payload = body.value as {
    title?: unknown;
    slug?: unknown;
    pageType?: unknown;
    template?: unknown;
    seoTitle?: unknown;
    seoDescription?: unknown;
    focusKeyword?: unknown;
  };

  const title = plainText(payload.title, 200);
  if (!title) return fail("Give the page a title.", 400);

  const rawSlug = String(payload.slug ?? "")
    .trim()
    .toLowerCase();
  const slug = normaliseSlug(rawSlug || title);
  if (!slug) return fail("That page address is not valid.", 400);

  const existing = await db
    .select({ id: pages.id })
    .from(pages)
    .where(eq(pages.slug, slug))
    .limit(1);
  if (existing.length) {
    return fail("A page already uses that address. Choose a different one.", 409);
  }

  const [created] = await db
    .insert(pages)
    .values({
      slug,
      title,
      pageType: String(payload.pageType ?? "custom").slice(0, 40),
      template: String(payload.template ?? "default").slice(0, 64),
      status: "draft",
      seoTitle: payload.seoTitle ? String(payload.seoTitle).slice(0, 200) : null,
      seoDescription: payload.seoDescription
        ? String(payload.seoDescription).slice(0, 500)
        : null,
      focusKeyword: payload.focusKeyword
        ? String(payload.focusKeyword).slice(0, 120)
        : null,
      createdBy: guard.user.id,
      updatedBy: guard.user.id,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created page",
    module: "pages",
    entity: "page",
    entityId: created.id,
    detail: title,
    ip: guard.ip,
  });

  return ok({ page: created });
}

/** Slug rules: lowercase letters, numbers and single dashes. */
export function normaliseSlug(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9/\-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}
