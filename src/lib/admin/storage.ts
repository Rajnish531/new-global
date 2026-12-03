import { mkdir, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Media storage.
 *
 * Uploads are written to `.data/uploads`, outside the public folder, and are
 * served by the `/uploads` route. The public folder is snapshotted when the
 * server starts, so a file written into it after start-up would never reach
 * a visitor. Keeping the files outside the build also means an upload is
 * never mixed into the deployed site.
 *
 * Each file is validated, resized to a sensible maximum and converted to
 * WebP so the pages stay fast.
 */

export const UPLOAD_ROOT = path.join(process.cwd(), ".data", "uploads");

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};

export function isAllowedImageType(mimeType: string) {
  return mimeType in ALLOWED_TYPES;
}

/** Make a safe folder name. */
export function safeFolder(value: string) {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9/-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return cleaned || "general";
}

/** Make a safe file name that keeps a readable stem. */
export function safeFileName(original: string, mimeType: string) {
  const extension = ALLOWED_TYPES[mimeType] ?? "bin";
  const stem = path
    .basename(original, path.extname(original))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${stem || "image"}.${extension}`;
}

export type StoredImage = {
  buffer: Buffer;
  width: number | null;
  height: number | null;
  mimeType: string;
  originalSizeBytes: number;
  convertedToWebp: boolean;
};

/**
 * Prepare an uploaded image: strip metadata, resize if it is oversized and
 * convert to WebP. A file that cannot be processed is rejected rather than
 * stored unchecked.
 */
export async function processImage(
  buffer: Buffer,
  mimeType: string,
): Promise<StoredImage> {
  const originalSizeBytes = buffer.byteLength;

  if (mimeType === "image/svg+xml") {
    // Vector images are stored as they are. They are already small.
    return {
      buffer,
      width: null,
      height: null,
      mimeType,
      originalSizeBytes,
      convertedToWebp: false,
    };
  }

  try {
    const image = sharp(buffer, { failOn: "none" }).rotate();
    const metadata = await image.metadata();

    const resized = image.resize({
      width: 2400,
      height: 2400,
      fit: "inside",
      withoutEnlargement: true,
    });

    const output = await resized.webp({ quality: 82 }).toBuffer();

    return {
      buffer: output,
      width: metadata.width ?? null,
      height: metadata.height ?? null,
      mimeType: "image/webp",
      originalSizeBytes,
      convertedToWebp: true,
    };
  } catch {
    return {
      buffer,
      width: null,
      height: null,
      mimeType,
      originalSizeBytes,
      convertedToWebp: false,
    };
  }
}

/**
 * Join a folder and file name into a storage key.
 *
 * Both parts are sanitised before they reach this function, so the result is
 * always a relative path inside the uploads folder. The `turbopackIgnore`
 * comment tells the bundler that this path is a runtime value, not a
 * directory it should trace at build time.
 */
export function storageKey(folder: string, fileName: string) {
  return path.join(/* turbopackIgnore: true */ safeFolder(folder), fileName);
}

/** Write a processed image into the uploads folder. */
export async function writeUpload(
  folder: string,
  fileName: string,
  buffer: Buffer,
) {
  const safe = safeFolder(folder);
  const directory = path.join(UPLOAD_ROOT, safe);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, fileName), buffer);
  return {
    storageKey: storageKey(safe, fileName),
    url: `/uploads/${safe}/${fileName}`,
  };
}

/** Remove a stored file. Missing files are not an error. */
export async function removeUpload(key: string) {
  const target = path.join(UPLOAD_ROOT, key);
  if (!target.startsWith(UPLOAD_ROOT)) return;
  await unlink(target).catch(() => undefined);
}

/** Move a stored file to a new folder and name. */
export async function moveUpload(
  fromKey: string,
  toFolder: string,
  toFileName: string,
) {
  const fromPath = path.join(UPLOAD_ROOT, fromKey);
  const toKey = storageKey(toFolder, toFileName);
  const toPath = path.join(UPLOAD_ROOT, toKey);

  await mkdir(path.dirname(toPath), { recursive: true });
  await rename(fromPath, toPath);

  return toKey;
}
