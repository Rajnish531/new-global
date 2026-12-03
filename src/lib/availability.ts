import { and, eq, inArray, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { bookings } from "@/lib/db/schema";
import {
  DEFAULT_BOOKING_SETTINGS,
  getBookingSettings,
  type BookingSettings,
} from "@/lib/booking-settings";

/**
 * Consultation availability.
 *
 * The working calendar is generated from the saved booking settings in IST
 * and reduced by the slots already taken in the `bookings` table. A slot can
 * never be offered twice, because the database also holds a unique index.
 */

export const CONSULTATION_TIMEZONE = "Asia/Kolkata";
export const CONSULTATION_TIMEZONE_LABEL = "IST (UTC+5:30)";
export const CONSULTATION_DURATION_MINUTES =
  DEFAULT_BOOKING_SETTINGS.durationMinutes;

/** India observes no daylight saving, so a fixed offset is exact. */
const IST_OFFSET_MINUTES = 330;

export type AvailabilitySlot = {
  /** Start instant in UTC, ISO 8601. */
  start: string;
  /** End instant in UTC, ISO 8601. */
  end: string;
  /** Calendar date in IST, YYYY-MM-DD. */
  date: string;
  /** Start time in IST, HH:MM. */
  time: string;
  /** Human label in IST, e.g. "09:30 – 10:00 IST". */
  istLabel: string;
};

export type AvailabilityDay = {
  date: string;
  /** e.g. "Thu" */
  weekday: string;
  /** e.g. "3 Dec" */
  label: string;
  slots: AvailabilitySlot[];
};

const pad = (value: number) => String(value).padStart(2, "0");

/** Midnight for the given IST calendar date, expressed as a UTC instant. */
function istMidnightUtc(date: string): number {
  const [year, month, day] = date.split("-").map(Number);
  return Date.UTC(year, month - 1, day) - IST_OFFSET_MINUTES * 60_000;
}

/**
 * A calendar date (YYYY-MM-DD) as a plain UTC timestamp. Used for weekday and
 * label formatting, where the IST midnight instant would roll back a day.
 */
function calendarDate(date: string): Date {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/** Today in IST, as YYYY-MM-DD. */
export function todayInIst(now: Date = new Date()): string {
  const shifted = new Date(now.getTime() + IST_OFFSET_MINUTES * 60_000);
  return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(
    shifted.getUTCDate(),
  )}`;
}

function addDays(date: string, days: number): string {
  const base = new Date(istMidnightUtc(date) + IST_OFFSET_MINUTES * 60_000);
  base.setUTCDate(base.getUTCDate() + days);
  return `${base.getUTCFullYear()}-${pad(base.getUTCMonth() + 1)}-${pad(
    base.getUTCDate(),
  )}`;
}

function weekdayLabel(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    timeZone: "UTC",
  }).format(calendarDate(date));
}

function dayLabel(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(calendarDate(date));
}

/** Every slot that exists for a given IST date, before bookings are applied. */
export function slotsForDate(
  date: string,
  settings: BookingSettings = DEFAULT_BOOKING_SETTINGS,
): AvailabilitySlot[] {
  const midnight = istMidnightUtc(date);
  const slots: AvailabilitySlot[] = [];

  const lastStart = settings.endMinutes - settings.durationMinutes;

  for (
    let minutes = settings.startMinutes;
    minutes <= lastStart;
    minutes += settings.intervalMinutes
  ) {
    const startUtc = new Date(midnight + minutes * 60_000);
    const endUtc = new Date(
      startUtc.getTime() + settings.durationMinutes * 60_000,
    );
    const startTime = `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
    const endMinutes = minutes + settings.durationMinutes;
    const endTime = `${pad(Math.floor(endMinutes / 60))}:${pad(endMinutes % 60)}`;

    slots.push({
      start: startUtc.toISOString(),
      end: endUtc.toISOString(),
      date,
      time: startTime,
      istLabel: `${startTime} – ${endTime} IST`,
    });
  }

  return slots;
}

/** Dates we publish availability for, starting tomorrow in IST. */
export function availableDates(
  now: Date = new Date(),
  settings: BookingSettings = DEFAULT_BOOKING_SETTINGS,
): string[] {
  const dates: string[] = [];
  let cursor = addDays(todayInIst(now), 1);

  for (let i = 0; i < settings.horizonDays; i += 1) {
    const weekday = calendarDate(cursor).getUTCDay();
    if (
      settings.workingDays.includes(weekday) &&
      !settings.blockedDates.includes(cursor)
    ) {
      dates.push(cursor);
    }
    cursor = addDays(cursor, 1);
  }

  return dates;
}

/** Booked slot start instants. Cancelled bookings free their slot again. */
async function bookedStarts(excludeBookingId?: number): Promise<Set<string>> {
  const rows = await db
    .select({ id: bookings.id, slotStart: bookings.slotStart })
    .from(bookings)
    .where(
      excludeBookingId
        ? and(
            ne(bookings.id, excludeBookingId),
            inArray(bookings.status, ["requested", "confirmed"]),
          )
        : inArray(bookings.status, ["requested", "confirmed"]),
    );

  return new Set(rows.map((row) => new Date(row.slotStart).toISOString()));
}

export type AvailabilityResult = {
  timezone: string;
  timezoneLabel: string;
  durationMinutes: number;
  generatedAt: string;
  days: AvailabilityDay[];
};

/**
 * Real availability: generated from the saved working calendar in IST and
 * reduced by the slots already booked in the database.
 */
export async function getAvailability(
  now: Date = new Date(),
): Promise<AvailabilityResult> {
  const settings = await getBookingSettings();
  const dates = availableDates(now, settings);
  const booked = await bookedStarts();
  const leadCutoff = now.getTime() + settings.leadMinutes * 60_000;

  const days: AvailabilityDay[] = [];

  for (const date of dates) {
    const slots = slotsForDate(date, settings).filter((slot) => {
      if (new Date(slot.start).getTime() < leadCutoff) return false;
      return !booked.has(new Date(slot.start).toISOString());
    });

    days.push({
      date,
      weekday: weekdayLabel(date),
      label: dayLabel(date),
      slots,
    });
  }

  return {
    timezone: CONSULTATION_TIMEZONE,
    timezoneLabel: CONSULTATION_TIMEZONE_LABEL,
    durationMinutes: settings.durationMinutes,
    generatedAt: now.toISOString(),
    days,
  };
}

export type SlotCheck =
  | { ok: true; slot: AvailabilitySlot }
  | { ok: false; reason: "invalid" | "unavailable" };

/**
 * Confirms a requested date and IST time is a genuine, bookable slot.
 * Used on the server before anything is written to the database.
 */
export async function checkSlot(
  date: string,
  time: string,
  now: Date = new Date(),
): Promise<SlotCheck> {
  const settings = await getBookingSettings();

  if (settings.blockedDates.includes(date)) {
    return { ok: false, reason: "invalid" };
  }

  const slot = slotsForDate(date, settings).find(
    (candidate) => candidate.time === time,
  );
  if (!slot) return { ok: false, reason: "invalid" };

  if (
    new Date(slot.start).getTime() <
    now.getTime() + settings.leadMinutes * 60_000
  ) {
    return { ok: false, reason: "unavailable" };
  }

  const booked = await bookedStarts();
  if (booked.has(new Date(slot.start).toISOString())) {
    return { ok: false, reason: "unavailable" };
  }

  return { ok: true, slot };
}
