import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { getSessionUser, hasPermission, type SessionUser } from "./session";
import type { PermissionKey } from "./permissions";
import { allowRequest } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ ok: true, ...data }, init);
}

export function fail(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, message, ...extra }, { status });
}

export type GuardResult =
  | { ok: true; user: SessionUser; ip: string }
  | { ok: false; response: NextResponse };

/**
 * Guard for every admin API route. Verifies the session, the required
 * permission and applies a rate limit to the client address.
 */
export async function requireAdmin(
  permission?: PermissionKey,
  options?: { rateLimit?: { limit: number; windowMs: number } },
): Promise<GuardResult> {
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    requestHeaders.get("x-real-ip") ??
    "unknown";

  if (options?.rateLimit) {
    const allowed = await allowRequest(
      `admin:${ip}`,
      options.rateLimit.limit,
      options.rateLimit.windowMs,
    );
    if (!allowed) {
      return {
        ok: false,
        response: fail(
          "Too many requests. Please wait a minute and try again.",
          429,
        ),
      };
    }
  }

  const user = await getSessionUser();
  if (!user) {
    return {
      ok: false,
      response: fail("Your session has ended. Please sign in again.", 401),
    };
  }

  if (permission && !hasPermission(user, permission)) {
    return {
      ok: false,
      response: fail(
        "Your role does not allow this action. Ask a Super Admin for access.",
        403,
      ),
    };
  }

  return { ok: true, user, ip: ip.slice(0, 64) };
}

/** Read a JSON body with a size guard and friendly error handling. */
export async function readJson(request: Request) {
  const raw = await request.text();
  if (raw.length > 2_000_000) {
    return { ok: false as const, message: "That request is too large." };
  }
  try {
    return { ok: true as const, value: JSON.parse(raw || "{}") as unknown };
  } catch {
    return { ok: false as const, message: "We could not read that request." };
  }
}

/** Escape a value for safe use inside a CSV cell. */
export function csvCell(value: unknown): string {
  const text = value === null || value === undefined ? "" : String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [headers.map(csvCell).join(",")];
  for (const row of rows) lines.push(row.map(csvCell).join(","));
  return lines.join("\r\n");
}
