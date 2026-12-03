import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "@/lib/admin/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /uploads/[...path] — serves an uploaded file.
 *
 * The media library stores files outside the public folder, because a
 * production server only serves the public folder as it was when the server
 * started. This route reads the file from disk on every request, so an
 * upload is available straight away and a renamed or moved file keeps
 * working.
 */

const CONTENT_TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
};

function contentTypeFor(filePath: string) {
  return CONTENT_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

/**
 * Resolve the requested path inside the uploads folder.
 *
 * Every segment is checked, so a request can never reach a file outside the
 * uploads folder.
 */
function resolveUploadPath(segments: string[]) {
  const parts = segments
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0);

  if (!parts.length) return null;
  if (parts.some((part) => part === "." || part === ".." || part.includes("/") || part.includes("\\"))) {
    return null;
  }

  const target = path.join(
    /* turbopackIgnore: true */ UPLOAD_ROOT,
    ...parts,
  );
  const root = path.resolve(UPLOAD_ROOT);
  if (!path.resolve(target).startsWith(root + path.sep)) return null;

  return target;
}

export async function GET(
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await context.params;

  const target = resolveUploadPath(Array.isArray(segments) ? segments : []);
  if (!target) {
    return new Response("Not found", { status: 404 });
  }

  let info: Awaited<ReturnType<typeof stat>>;
  try {
    info = await stat(/* turbopackIgnore: true */ target);
  } catch {
    return new Response("Not found", { status: 404 });
  }

  if (!info.isFile()) {
    return new Response("Not found", { status: 404 });
  }

  const etag = `"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;

  if (request.headers.get("if-none-match") === etag) {
    return new Response(null, { status: 304, headers: { ETag: etag } });
  }

  let body: Buffer;
  try {
    body = await readFile(/* turbopackIgnore: true */ target);
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const contentType = contentTypeFor(target);

  const headers = new Headers({
    "Content-Type": contentType,
    "Content-Length": String(body.byteLength),
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    ETag: etag,
    "X-Content-Type-Options": "nosniff",
  });

  if (contentType === "image/svg+xml") {
    // An SVG can carry script. Serving it with a strict policy means it can
    // be shown as an image but cannot run anything when opened directly.
    headers.set(
      "Content-Security-Policy",
      "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    );
  }

  return new Response(new Uint8Array(body), { headers });
}
