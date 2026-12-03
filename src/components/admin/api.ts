"use client";

/**
 * Small helpers for talking to the admin API from the dashboard.
 *
 * Every response has the same shape, so the screens can share one error
 * path and always show the server's plain-language message.
 */

export type AdminResult<T> = {
  ok: boolean;
  message?: string;
  data?: T;
};

export async function adminFetch<T>(
  url: string,
  options?: RequestInit & { json?: unknown },
): Promise<AdminResult<T>> {
  const { json, ...init } = options ?? {};

  try {
    const response = await fetch(url, {
      ...init,
      headers: {
        ...(json !== undefined ? { "content-type": "application/json" } : {}),
        ...(init.headers ?? {}),
      },
      ...(json !== undefined ? { body: JSON.stringify(json) } : {}),
      cache: "no-store",
    });

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      if (!response.ok) {
        return {
          ok: false,
          message: "That request could not be completed. Please try again.",
        };
      }
      return { ok: true, data: undefined as T };
    }

    const payload = await response.json();

    if (!response.ok || payload?.ok === false) {
      return {
        ok: false,
        message:
          payload?.message ??
          "That request could not be completed. Please try again.",
      };
    }

    return { ok: true, data: payload as T };
  } catch {
    return {
      ok: false,
      message:
        "We could not reach the server. Check your connection and try again.",
    };
  }
}

/** Format a date for the dashboard. */
export function formatDateTime(value: string | Date | null | undefined) {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/** Format a date without the time. */
export function formatDate(value: string | Date | null | undefined) {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
  }).format(date);
}
