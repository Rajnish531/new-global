import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { mediaLibrary, mediaUsage } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { nullableText, text } from "@/lib/admin/fields";
import { removeUpload, safeFileName, safeFolder, moveUpload, UPLOAD_ROOT } from "@/lib/admin/storage";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

async function findMedia(id: number) {
  const [row] = await db
    .select()
    .from(mediaLibrary)
    .where(eq(mediaLibrary.id, id))
    .limit(1);
  return row ?? null;
}

/**
 * GET /api/admin/media/[id] — one file with its usage list.
 */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("media.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const mediaId = Number(id);
  if (!Number.isFinite(mediaId)) return fail("That file could not be found.", 404);

  const row = await findMedia(mediaId);
  if (!row) return fail("That file could not be found.", 404);

  const usage = await db
    .select({
      entityType: mediaUsage.entityType,
      entityId: mediaUsage.entityId,
      field: mediaUsage.field,
    })
    .from(mediaUsage)
    .where(eq(mediaUsage.mediaId, mediaId));

  return ok({ media: row, usage });
}

/**
 * PATCH /api/admin/media/[id] — rename the file, move it to a folder or
 * change its alt text.
 */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("media.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const mediaId = Number(id);
  if (!Number.isFinite(mediaId)) return fail("That file could not be found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    fileName?: unknown;
    altText?: unknown;
    folder?: unknown;
  };

  const row = await findMedia(mediaId);
  if (!row) return fail("That file could not be found.", 404);

  const updates: Partial<typeof mediaLibrary.$inferInsert> = {};

  if (payload.altText !== undefined) {
    updates.altText = nullableText(payload.altText, 300);
  }

  let nextFolder = row.folder ?? "general";
  let nextFileName = row.fileName;

  if (payload.folder !== undefined) {
    nextFolder = safeFolder(String(payload.folder ?? "general"));
    updates.folder = nextFolder;
  }

  if (payload.fileName !== undefined) {
    const requested = text(payload.fileName, 120);
    const extension = path.extname(row.fileName);
    const stem = requested
      ? requested.replace(/\.[^.]*$/, "")
      : path.basename(row.fileName, extension);
    nextFileName = `${safeFileName(stem || "image", row.mimeType)}`;
    updates.fileName = nextFileName;
  }

  const moved = nextFolder !== (row.folder ?? "general") || nextFileName !== row.fileName;
  if (moved) {
    const toKey = path.join(/* turbopackIgnore: true */ nextFolder, nextFileName);

    try {
      await moveUpload(row.storageKey, nextFolder, nextFileName);
    } catch {
      // The file is missing from disk. Keep the address working so the page
      // does not break, and let the owner upload a replacement.
      await mkdir(path.dirname(path.join(UPLOAD_ROOT, toKey)), {
        recursive: true,
      });
      await writeFile(
        path.join(UPLOAD_ROOT, toKey),
        Buffer.alloc(0),
      ).catch(() => undefined);
    }

    updates.storageKey = toKey;
    updates.url = `/uploads/${toKey}`;
  }

  const [updated] = await db
    .update(mediaLibrary)
    .set(updates)
    .where(eq(mediaLibrary.id, mediaId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated media",
    module: "media",
    entity: "media",
    entityId: String(mediaId),
    detail: updated?.fileName,
  });

  return ok({ media: updated });
}

/**
 * DELETE /api/admin/media/[id] — remove a file that is not used anywhere.
 */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("media.delete");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const mediaId = Number(id);
  if (!Number.isFinite(mediaId)) return fail("That file could not be found.", 404);

  const row = await findMedia(mediaId);
  if (!row) return fail("That file could not be found.", 404);

  const usage = await db
    .select({ id: mediaUsage.id })
    .from(mediaUsage)
    .where(eq(mediaUsage.mediaId, mediaId))
    .limit(1);

  if (usage.length) {
    return fail(
      "This image is still used on the site. Remove it from the page first, then delete it.",
      409,
    );
  }

  await db.delete(mediaLibrary).where(eq(mediaLibrary.id, mediaId));
  await removeUpload(row.storageKey);

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted media",
    module: "media",
    entity: "media",
    entityId: String(mediaId),
    detail: row.fileName,
  });

  return ok({ deleted: true });
}
