import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { nullableText, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Settings that only a Super Admin may change. Everything else can be
 * changed by anyone with the general settings permission.
 */
const PROTECTED_KEYS = new Set([
  "admin_session_policy",
  "admin_email",
  "security",
  "session_idle_timeout",
]);

/** Keys whose value is a list rather than a single value. */
const LIST_KEYS = new Set(["social_links", "brand_colors", "features"]);

/** GET /api/admin/settings — every setting, grouped. */
export async function GET() {
  const guard = await requireAdmin("settings.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(siteSettings)
    .orderBy(asc(siteSettings.group), asc(siteSettings.label));

  const groups: Record<
    string,
    { key: string; value: unknown; label: string; type: string; protected: boolean }[]
  > = {};

  for (const row of rows) {
    const bucket = (groups[row.group] ??= []);
    bucket.push({
      key: row.key,
      value: row.value,
      label: row.label,
      type: row.type,
      protected: PROTECTED_KEYS.has(row.key),
    });
  }

  return ok({ groups, total: rows.length });
}

/**
 * PUT /api/admin/settings — save one or more settings.
 */
export async function PUT(request: Request) {
  const guard = await requireAdmin("settings.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as { values?: unknown; group?: unknown };

  if (!payload.values || typeof payload.values !== "object") {
    return fail("There was nothing to save.", 400);
  }

  const values = payload.values as Record<string, unknown>;
  const group =
    typeof payload.group === "string" && payload.group
      ? payload.group.slice(0, 60)
      : "general";

  const touchingProtected = Object.keys(values).some((key) =>
    PROTECTED_KEYS.has(key),
  );

  if (touchingProtected && !guard.user.canManageSecurity) {
    return fail(
      "These settings can only be changed by a Super Admin.",
      403,
    );
  }

  const saved: string[] = [];

  for (const [key, rawValue] of Object.entries(values)) {
    if (!/^[a-z0-9_]{1,120}$/i.test(key)) continue;

    const existing = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.key, key))
      .limit(1);

    let value: unknown = rawValue;

    if (typeof rawValue === "string") {
      if (LIST_KEYS.has(key)) {
        value = rawValue
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      } else {
        value = nullableText(rawValue, 4000);
      }
    }

    if (existing.length) {
      await db
        .update(siteSettings)
        .set({
          value: value as never,
          group,
          updatedBy: guard.user.id,
          updatedAt: new Date(),
        })
        .where(eq(siteSettings.key, key));
    } else {
      await db.insert(siteSettings).values({
        key,
        value: value as never,
        group,
        label: key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (char) => char.toUpperCase()),
        type: typeof value === "number" ? "number" : "text",
        updatedBy: guard.user.id,
      });
    }

    saved.push(key);
  }

  if (!saved.length) {
    return fail("There was nothing to save.", 400);
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated site settings",
    module: "settings",
    entity: "settings",
    detail: saved.join(", "),
  });

  return ok({ saved });
}
