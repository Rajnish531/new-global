import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  blogPosts,
  cmsIndustries,
  cmsServices,
  mediaLibrary,
  mediaUsage,
  pageSections,
  pages,
  portfolioProjects,
  siteSettings,
} from "@/lib/db/schema";
import { fail, ok, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";
import {
  isAllowedImageType,
  MAX_UPLOAD_BYTES,
  processImage,
  safeFileName,
  safeFolder,
  writeUpload,
} from "@/lib/admin/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/media
 *
 * Lists the media library with a search term and folder filter, and reports
 * how many places each file is used so a file in use cannot be deleted by
 * accident.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin("media.view");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const search = (url.searchParams.get("search") ?? "").trim().toLowerCase();
  const folder = url.searchParams.get("folder");

  const rows = await db
    .select()
    .from(mediaLibrary)
    .orderBy(desc(mediaLibrary.createdAt));

  const filtered = rows.filter((row) => {
    if (folder && folder !== "all" && row.folder !== folder) return false;
    if (!search) return true;
    return (
      row.fileName.toLowerCase().includes(search) ||
      (row.originalName ?? "").toLowerCase().includes(search) ||
      (row.altText ?? "").toLowerCase().includes(search)
    );
  });

  const usageRows = await db
    .select({
      mediaId: mediaUsage.mediaId,
      entityType: mediaUsage.entityType,
      field: mediaUsage.field,
    })
    .from(mediaUsage);

  const usageByMedia = new Map<number, number>();
  for (const row of usageRows) {
    usageByMedia.set(row.mediaId, (usageByMedia.get(row.mediaId) ?? 0) + 1);
  }

  return ok({
    media: filtered.map((row) => ({
      ...row,
      usageCount: usageByMedia.get(row.id) ?? 0,
    })),
    folders: Array.from(new Set(rows.map((row) => row.folder ?? "general"))),
    total: rows.length,
  });
}

/**
 * POST /api/admin/media
 *
 * Accepts one or more uploaded images as multipart form data. Each file is
 * validated, resized and converted to WebP before it is stored.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin("media.edit");
  if (!guard.ok) return guard.response;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("We could not read that upload.", 400);
  }

  const files = form.getAll("files").filter((value): value is File => value instanceof File);
  if (!files.length) {
    return fail("Choose at least one image to upload.", 400);
  }
  if (files.length > 20) {
    return fail("Upload up to twenty images at a time.", 400);
  }

  const folder = safeFolder(String(form.get("folder") ?? "general"));
  const altText = text(form.get("altText"), 300) ?? null;

  const created: (typeof mediaLibrary.$inferSelect)[] = [];

  for (const file of files) {
    if (file.size > MAX_UPLOAD_BYTES) {
      return fail(
        `“${file.name}” is larger than 8 MB. Please compress it or upload a smaller file.`,
        413,
      );
    }

    if (!isAllowedImageType(file.type)) {
      return fail(
        `“${file.name}” is not a supported image. Use JPEG, PNG, WebP, AVIF, GIF or SVG.`,
        415,
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const processed = await processImage(buffer, file.type);

    const originalName = safeFileName(file.name, file.type);
    const storedName =
      processed.convertedToWebp
        ? originalName.replace(/\.[^.]+$/, ".webp")
        : originalName;

    const { storageKey, url } = await writeUpload(folder, storedName, processed.buffer);

    const [row] = await db
      .insert(mediaLibrary)
      .values({
        fileName: storedName,
        originalName: file.name.slice(0, 255),
        mimeType: processed.mimeType,
        sizeBytes: processed.buffer.byteLength,
        originalSizeBytes: processed.originalSizeBytes,
        width: processed.width,
        height: processed.height,
        url,
        storageKey,
        altText,
        folder,
        convertedToWebp: processed.convertedToWebp,
        uploadedBy: guard.user.id,
      })
      .returning();

    created.push(row);
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: `Uploaded ${created.length} file${created.length === 1 ? "" : "s"}`,
    module: "media",
    entity: "media",
    entityId: created[0]?.id,
    detail: folder,
  });

  return ok({ media: created });
}

/**
 * PATCH /api/admin/media/[id] — handled in the nested route.
 * This branch keeps the collection route honest about what it supports.
 */
export async function PATCH() {
  return fail("Use /api/admin/media/[id] to change a file.", 400);
}
