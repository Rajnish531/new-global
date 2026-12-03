import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published", "scheduled", "archived"] as const;

/** GET /api/admin/posts/[id] */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("posts.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isInteger(postId)) return fail("That article was not found.", 404);

  const rows = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.id, postId))
    .limit(1);
  const post = rows[0];
  if (!post) return fail("That article was not found.", 404);

  return ok({ post });
}

/** PATCH /api/admin/posts/[id] */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("posts.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isInteger(postId)) return fail("That article was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.id, postId))
    .limit(1);
  const post = existing[0];
  if (!post) return fail("That article was not found.", 404);

  const updates: Partial<typeof blogPosts.$inferInsert> = {
    updatedAt: new Date(),
    updatedBy: guard.user.id,
  };

  if (payload.title !== undefined) {
    const title = text(payload.title, 240);
    if (!title) return fail("Give the article a title.", 400);
    updates.title = title;
  }

  if (payload.slug !== undefined) {
    const slug = slugify(String(payload.slug));
    if (!slug) return fail("That article address is not valid.", 400);
    const clash = await db
      .select({ id: blogPosts.id })
      .from(blogPosts)
      .where(eq(blogPosts.slug, slug));
    if (clash.some((row) => row.id !== postId)) {
      return fail("Another article already uses that address.", 409);
    }
    updates.slug = slug;
  }

  const simple = [
    "excerpt",
    "categorySlug",
    "authorSlug",
    "image",
    "imageAlt",
    "readingTime",
    "seoTitle",
    "seoDescription",
    "focusKeyword",
    "ogImage",
  ] as const;

  for (const key of simple) {
    if (payload[key] === undefined) continue;
    const value = text(payload[key], 1000);
    (updates as Record<string, unknown>)[key] = value ?? null;
  }

  if (payload.tags !== undefined) {
    if (!Array.isArray(payload.tags)) {
      return fail("Tags must be a list of words.", 400);
    }
    updates.tags = payload.tags
      .filter((tag): tag is string => typeof tag === "string")
      .map((tag) => tag.trim().slice(0, 60))
      .filter(Boolean)
      .slice(0, 20);
  }

  if (payload.featured !== undefined) {
    updates.featured = payload.featured === true;
  }

  if (payload.noindex !== undefined) {
    updates.noindex = payload.noindex === true;
  }

  if (payload.body !== undefined) {
    if (!Array.isArray(payload.body)) {
      return fail("The article body must be a list of sections.", 400);
    }
    updates.body = payload.body.slice(0, 80).flatMap((section) => {
      if (!section || typeof section !== "object") return [];
      const entry = section as Record<string, unknown>;
      const paragraphs = Array.isArray(entry.paragraphs)
        ? entry.paragraphs
            .filter((line): line is string => typeof line === "string")
            .map((line) => line.trim().slice(0, 4000))
            .filter(Boolean)
        : [];
      const heading =
        typeof entry.heading === "string"
          ? entry.heading.trim().slice(0, 200)
          : "";
      if (!heading && !paragraphs.length) return [];
      return [{ heading, paragraphs }];
    });
  }

  if (payload.status !== undefined) {
    if (!STATUSES.includes(payload.status as never)) {
      return fail("Choose a valid status.", 400);
    }
    const status = payload.status as (typeof STATUSES)[number];
    updates.status = status;

    if (status === "scheduled") {
      const scheduledAt = new Date(String(payload.scheduledAt ?? ""));
      if (Number.isNaN(scheduledAt.getTime())) {
        return fail("Choose a valid date and time for publishing.", 400);
      }
      if (scheduledAt.getTime() <= Date.now()) {
        return fail("Choose a publishing time in the future.", 400);
      }
      updates.scheduledAt = scheduledAt;
    } else {
      updates.scheduledAt = null;
    }

    if (status === "published" && !post.publishedAt) {
      updates.publishedAt = new Date();
    }
  }

  const [updated] = await db
    .update(blogPosts)
    .set(updates)
    .where(eq(blogPosts.id, postId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated a blog article",
    module: "blog",
    entity: "post",
    entityId: postId,
    detail: updated.title,
  });

  return ok({ post: updated });
}

/** DELETE /api/admin/posts/[id] */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("posts.delete");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isInteger(postId)) return fail("That article was not found.", 404);

  const existing = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.id, postId))
    .limit(1);
  const post = existing[0];
  if (!post) return fail("That article was not found.", 404);

  await db.delete(blogPosts).where(eq(blogPosts.id, postId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted a blog article",
    module: "blog",
    entity: "post",
    entityId: postId,
    detail: post.title,
  });

  return ok({ deleted: true });
}
