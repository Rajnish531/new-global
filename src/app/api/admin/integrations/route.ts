import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { integrations } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { boolean, nullableText, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The integrations that can be connected. The secret for each one lives in
 * an environment variable on the server; only the variable name is stored in
 * the database, never the value.
 */
export const INTEGRATION_CATALOGUE = [
  {
    key: "google_analytics",
    name: "Google Analytics",
    provider: "Google",
    description:
      "Traffic figures for the reports screen. Needs a GA4 measurement ID.",
    secretEnvName: null,
    configKeys: ["measurementId"],
  },
  {
    key: "search_console",
    name: "Google Search Console",
    provider: "Google",
    description:
      "Search queries and indexing status for the SEO screen. Needs an OAuth client.",
    secretEnvName: "SEARCH_CONSOLE_CLIENT_SECRET",
    configKeys: ["siteUrl", "clientId"],
  },
  {
    key: "google_tag_manager",
    name: "Google Tag Manager",
    provider: "Google",
    description: "Loads your own tags on every page.",
    secretEnvName: null,
    configKeys: ["containerId"],
  },
  {
    key: "resend",
    name: "Resend",
    provider: "Resend",
    description:
      "Sends the enquiry notifications, password resets and consultation emails.",
    secretEnvName: "RESEND_API_KEY",
    configKeys: ["fromEmail"],
  },
  {
    key: "whatsapp",
    name: "WhatsApp Business",
    provider: "Meta",
    description: "The WhatsApp link used in the header and contact sections.",
    secretEnvName: null,
    configKeys: ["number"],
  },
  {
    key: "calendar",
    name: "Google Calendar",
    provider: "Google",
    description:
      "Adds confirmed consultations to a shared calendar. Needs an OAuth client.",
    secretEnvName: "CALENDAR_CLIENT_SECRET",
    configKeys: ["calendarId"],
  },
] as const;

/**
 * GET /api/admin/integrations — which providers are connected.
 *
 * The status reflects the real environment, so an integration without a key
 * is reported as not connected rather than pretending to work.
 */
export async function GET() {
  const guard = await requireAdmin("integrations.view");
  if (!guard.ok) return guard.response;

  const rows = await db.select().from(integrations).orderBy(asc(integrations.name));

  const byKey = new Map(rows.map((row) => [row.key, row]));

  const items = INTEGRATION_CATALOGUE.map((entry) => {
    const row = byKey.get(entry.key);
    const secretPresent = entry.secretEnvName
      ? Boolean(process.env[entry.secretEnvName])
      : null;

    let status: "connected" | "not_connected" | "disabled" = "not_connected";
    if (row?.isEnabled && (secretPresent === null || secretPresent)) {
      status = "connected";
    } else if (row?.isEnabled && secretPresent === false) {
      status = "not_connected";
    } else if (row && !row.isEnabled) {
      status = "disabled";
    }

    return {
      key: entry.key,
      name: entry.name,
      provider: entry.provider,
      description: entry.description,
      isEnabled: row?.isEnabled ?? false,
      config: row?.config ?? {},
      secretEnvName: entry.secretEnvName,
      secretPresent,
      status,
      lastCheckedAt: row?.lastCheckedAt ?? null,
      lastError: row?.lastError ?? null,
    };
  });

  return ok({ integrations: items });
}

/**
 * PUT /api/admin/integrations — turn an integration on or off and set its
 * public identifiers. Secrets are never accepted here.
 */
export async function PUT(request: Request) {
  const guard = await requireAdmin("integrations.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    key?: unknown;
    isEnabled?: unknown;
    config?: unknown;
  };

  const key = text(payload.key, 80);
  if (!key) return fail("Choose an integration to update.", 400);

  const entry = INTEGRATION_CATALOGUE.find((item) => item.key === key);
  if (!entry) return fail("That integration is not available.", 404);

  const isEnabled = boolean(payload.isEnabled) ?? false;

  if (isEnabled && entry.secretEnvName && !process.env[entry.secretEnvName]) {
    return fail(
      `${entry.secretEnvName} is not set on this deployment, so ${entry.name} cannot be turned on yet.`,
      400,
    );
  }

  const config =
    payload.config && typeof payload.config === "object"
      ? (payload.config as Record<string, unknown>)
      : {};

  const cleanConfig: Record<string, unknown> = {};
  for (const configKey of entry.configKeys) {
    const value = config[configKey];
    if (typeof value === "string") {
      const cleaned = nullableText(value, 300);
      if (cleaned !== undefined) cleanConfig[configKey] = cleaned;
    } else if (typeof value === "number" || typeof value === "boolean") {
      cleanConfig[configKey] = value;
    }
  }

  const status = isEnabled ? "connected" : "not_connected";

  const [saved] = await db
    .insert(integrations)
    .values({
      key,
      name: entry.name,
      provider: entry.provider,
      description: entry.description,
      isEnabled,
      config: cleanConfig,
      secretEnvName: entry.secretEnvName,
      status,
      lastCheckedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: integrations.key,
      set: {
        isEnabled,
        config: cleanConfig,
        status,
        lastCheckedAt: new Date(),
        lastError: null,
        updatedAt: new Date(),
      },
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: isEnabled ? "Enabled integration" : "Disabled integration",
    module: "integrations",
    entity: "integration",
    entityId: String(saved.id),
    detail: entry.name,
  });

  return ok({ integration: saved });
}
