import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { siteSettings } from "@/lib/db/schema";

/**
 * Consultation availability settings.
 *
 * These live in `site_settings` so the owner can change working hours,
 * slot length and blocked dates from the dashboard. The values here are the
 * defaults used when a setting has never been saved.
 */

export type BookingSettings = {
  /** Weekday numbers, 0 = Sunday. */
  workingDays: number[];
  /** First slot start, in minutes after midnight (IST). */
  startMinutes: number;
  /** Last slot end, in minutes after midnight (IST). */
  endMinutes: number;
  durationMinutes: number;
  intervalMinutes: number;
  /** Minimum notice before a slot can be requested, in minutes. */
  leadMinutes: number;
  /** How many days ahead availability is published. */
  horizonDays: number;
  /** Dates that are not available, as YYYY-MM-DD. */
  blockedDates: string[];
};

export const DEFAULT_BOOKING_SETTINGS: BookingSettings = {
  workingDays: [1, 2, 3, 4, 5, 6],
  startMinutes: 9 * 60 + 30,
  endMinutes: 18 * 60 + 30,
  durationMinutes: 30,
  intervalMinutes: 30,
  leadMinutes: 180,
  horizonDays: 21,
  blockedDates: [],
};

function toMinutes(value: unknown, fallback: number) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const match = value.match(/^(\d{1,2}):(\d{2})$/);
    if (match) return Number(match[1]) * 60 + Number(match[2]);
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

/** Read the current booking settings from the database. */
export async function getBookingSettings(): Promise<BookingSettings> {
  const rows = await db
    .select({ key: siteSettings.key, value: siteSettings.value })
    .from(siteSettings)
    .where(eq(siteSettings.group, "bookings"));

  const values = new Map(rows.map((row) => [row.key, row.value]));
  const defaults = DEFAULT_BOOKING_SETTINGS;

  const workingDays = Array.isArray(values.get("booking_working_days"))
    ? (values.get("booking_working_days") as number[]).filter(
        (day) => typeof day === "number" && day >= 0 && day <= 6,
      )
    : defaults.workingDays;

  const blockedDates = Array.isArray(values.get("booking_blocked_dates"))
    ? (values.get("booking_blocked_dates") as string[]).filter(
        (date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date),
      )
    : defaults.blockedDates;

  return {
    workingDays: workingDays.length ? workingDays : defaults.workingDays,
    startMinutes: toMinutes(
      values.get("booking_start_time"),
      defaults.startMinutes,
    ),
    endMinutes: toMinutes(values.get("booking_end_time"), defaults.endMinutes),
    durationMinutes: toMinutes(
      values.get("booking_duration_minutes"),
      defaults.durationMinutes,
    ),
    intervalMinutes: toMinutes(
      values.get("booking_interval_minutes"),
      defaults.intervalMinutes,
    ),
    leadMinutes: toMinutes(
      values.get("booking_lead_minutes"),
      defaults.leadMinutes,
    ),
    horizonDays: toMinutes(
      values.get("booking_horizon_days"),
      defaults.horizonDays,
    ),
    blockedDates,
  };
}
