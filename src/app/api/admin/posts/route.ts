import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogAuthors, blogCategories, blogPosts } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text, safeHref } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = ["draft", "published", "scheduled", "archived"] as const;

type BodyParagraph = {
  heading: string;
  paragraphs: string[];
};

/**
 * Blog articles are stored as structured sections so the public page can
 * render them without interpreting any markup. Only plain text is accepted.
 */
function sanitiseBody(value: unknown): BodyParagraph[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 80).flatMap((section) => {
    if (!section || typeof section !== "object") return [];
    const entry = section as Record<string, unknown>;
    const paragraphs = Array.isArray(entry.paragraphs)
      ? entry.paragraphs
          .filter((line): line is string => typeof line === "string")
          .map((line) => line.trim().slice(0, 4000))
          .filter(Boolean)
      : [];
    const heading =
      typeof entry.heading === "string" ? entry.heading.trim().slice(0, 200) : "";
    if (!heading && !paragraphs.length) return [];
    return [{ heading, paragraphs }];
  });
}

function sanitiseTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((tag): tag is string => typeof tag === "string")
    .map((tag) => tag.trim().slice(0, 60))
    .filter(Boolean)
    .slice(0, 20);
}

function sanitiseReferences(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 30).flatMap((ref) => {
    if (!ref || typeof ref !== "object") return [];
    const entry = ref as Record<string, unknown>;
    const label =
      typeof entry.label === "string" ? entry.label.trim().slice(0, 160) : "";
    const href =
      typeof entry.href === "string" ? entry.href.trim().slice(0, 600) : "";
    if (!label || !href) return [];
    if (!href.startsWith("/") && !/^https?:\/\//i.test(href)) return [];
    return [{ label, href, external: /^https?:\/\//i.test(href) }];
  });
}

/** GET /api/admin/posts — every article with its authors and categories. */
export async function GET(request: Request) {
  const guard = await requireAdmin("posts.view");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const status = url.searchParams.get("status");

  const rows = await db
    .select()
    .from(blogPosts)
    .where(
      status && STATUSES.includes(status as never)
        ? eq(blogPosts.status, status)
        : undefined,
    )
    .orderBy(desc(blogPosts.createdAt));

  const [categories, authors] = await Promise.all([
    db.select().from(blogCategories).orderBy(asc(blogCategories.displayOrder)),
    db.select().from(blogAuthors).orderBy(asc(blogAuthors.displayOrder)),
  ]);

  return ok({ posts: rows, categories, authors });
}

/** POST /api/admin/posts — write a new article. */
export async function POST(request: Request) {
  const guard = await requireAdmin("posts.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const title = text(payload.title, 240);
  if (!title) return fail("Give the article a title.", 400);

  const slug = slugify(String(payload.slug ?? title));
  if (!slug) return fail("That article address is not valid.", 400);

  const existing = await db
    .select({ id: blogPosts.id })
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);
  if (existing.length) {
    return fail("An article already uses that address.", 409);
  }

  const status = STATUSES.includes(payload.status as never)
    ? (payload.status as (typeof STATUSES)[number])
    : "draft";

  let scheduledAt: Date | null = null;
  if (status === "scheduled") {
    scheduledAt = new Date(String(payload.scheduledAt ?? ""));
    if (Number.isNaN(scheduledAt.getTime())) {
      return fail("Choose a valid date and time for publishing.", 400);
    }
    if (scheduledAt.getTime() <= Date.now()) {
      return fail("Choose a publishing time in the future.", 400);
    }
  }

  const [created] = await db
    .insert(blogPosts)
    .values({
      slug,
      title,
      excerpt: text(payload.excerpt, 1000) ?? null,
      categorySlug: text(payload.categorySlug, 120) ?? null,
      authorSlug: text(payload.authorSlug, 120) ?? null,
      tags: sanitiseTags(payload.tags),
      image: safeHref(payload.image) ?? null,
      imageAlt: text(payload.imageAlt, 300) ?? null,
      featured: payload.featured === true,
      readingTime: text(payload.readingTime, 40) ?? null,
      body: sanitiseBody(payload.body),
      references: sanitiseReferences(payload.references),
      content: {},
      seoTitle: text(payload.seoTitle, 200) ?? null,
      seoDescription: text(payload.seoDescription, 500) ?? null,
      focusKeyword: text(payload.focusKeyword, 120) ?? null,
      ogImage: text(payload.ogImage, 600) ?? null,
      status,
      scheduledAt,
      publishedAt: status === "published" ? new Date() : null,
      createdBy: guard.user.id,
      updatedBy: guard.user.id,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created a blog article",
    module: "blog",
    entity: "post",
    entityId: created.id,
    detail: title,
  });

  return ok({ post: created });
}
