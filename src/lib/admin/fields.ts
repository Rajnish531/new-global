/**
 * Small helpers shared by the admin API routes.
 */

/** Trim and cap a text value coming from the browser. */
export function text(
  value: unknown,
  max = 4000,
): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, max);
}

/**
 * Reduce a value to plain writing.
 *
 * The editor stores writing, not markup, so any tag that reaches the server
 * is removed. A script or style block is dropped whole, and what is left has
 * its tags and the remaining angle brackets removed. That keeps markup out
 * of the database and out of the public page.
 */
export function plainText(value: unknown, max = 4000): string | undefined {
  if (typeof value !== "string") return undefined;

  const withoutBlocks = value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");

  const withoutTags = withoutBlocks.replace(/<[^>]*>/g, "");

  const decoded = withoutTags
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&#0*39;/g, "'");

  const cleaned = decoded.replace(/[<>]/g, "").trim();
  if (!cleaned) return undefined;
  return cleaned.slice(0, max);
}

/** Trim and cap a text value, returning null for an empty string. */
export function nullableText(
  value: unknown,
  max = 4000,
): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

/** A URL or path that is safe to store and to render as a link. */
export function safeHref(value: unknown, max = 600): string | null {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return null;
  if (raw.length > max) return null;
  // Only relative paths and http(s) links are allowed. This blocks
  // javascript: and data: URLs from reaching the rendered page.
  if (raw.startsWith("/") || raw.startsWith("#")) return raw.slice(0, max);
  if (/^https?:\/\//i.test(raw)) return raw.slice(0, max);
  return null;
}

/** A boolean from a checkbox or switch. */
export function boolean(value: unknown): boolean | undefined {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
}

/** An integer from a form field. */
export function integer(value: unknown): number | undefined {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return undefined;
  return Math.round(parsed);
}

/** Slug rules: lowercase letters, numbers and single dashes. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9/\-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}

/** Keep only known keys from an object, dropping anything unexpected. */
export function pick<T extends Record<string, unknown>>(
  input: unknown,
  keys: (keyof T)[],
): Partial<T> {
  if (!input || typeof input !== "object") return {};
  const source = input as Record<string, unknown>;
  const result: Record<string, unknown> = {};
  for (const key of keys) {
    const name = String(key);
    if (source[name] !== undefined) result[name] = source[name];
  }
  return result as Partial<T>;
}
