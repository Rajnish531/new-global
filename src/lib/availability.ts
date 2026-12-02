import { and, eq, inArray, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { consultations } from "@/lib/db/schema";

/** All consultation times are handled in Indian Standard Time (UTC+5:30). */
export const CONSULTATION_TIMEZONE = "Asia/Kolkata";
export const CONSULTATION_TIMEZONE_LABEL = "IST (UTC+5:30)";
export const CONSULTATION_DURATION_MINUTES = 30;

/** India observes no daylight saving, so a fixed offset is exact. */
const IST_OFFSET_MINUTES = 330;

/** Working day in IST: 09:30 to 18:30, Monday to Saturday. */
const FIRST_SLOT_MINUTES = 9 * 60 + 30;
const LAST_SLOT_START_MINUTES = 18 * 60;
const SLOT_INTERVAL_MINUTES = 30;

/** How far ahead we publish availability. */
export const AVAILABILITY_DAYS = 21;

/** Minimum notice before a slot can be requested. */
const MIN_LEAD_MINUTES = 180;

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

/** Sunday is the only closed day. */
function isSunday(date: string): boolean {
  return calendarDate(date).getUTCDay() === 0;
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
export function slotsForDate(date: string): AvailabilitySlot[] {
  const midnight = istMidnightUtc(date);
  const slots: AvailabilitySlot[] = [];

  for (
    let minutes = FIRST_SLOT_MINUTES;
    minutes <= LAST_SLOT_START_MINUTES;
    minutes += SLOT_INTERVAL_MINUTES
  ) {
    const startUtc = new Date(midnight + minutes * 60_000);
    const endUtc = new Date(startUtc.getTime() + CONSULTATION_DURATION_MINUTES * 60_000);
    const startTime = `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
    const endMinutes = minutes + CONSULTATION_DURATION_MINUTES;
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
export function availableDates(now: Date = new Date()): string[] {
  const dates: string[] = [];
  let cursor = addDays(todayInIst(now), 1);

  for (let i = 0; i < AVAILABILITY_DAYS; i += 1) {
    if (!isSunday(cursor)) {
      dates.push(cursor);
    }
    cursor = addDays(cursor, 1);
  }

  return dates;
}

/** Booked slots, keyed by `date|time`. Cancelled requests free their slot again. */
async function bookedKeys(excludeConsultationId?: number): Promise<Set<string>> {
  const rows = await db
    .select({
      id: consultations.id,
      slotStart: consultations.slotStart,
      preferredDate: consultations.preferredDate,
      preferredTime: consultations.preferredTime,
    })
    .from(consultations)
    .where(
      excludeConsultationId
        ? and(
            ne(consultations.id, excludeConsultationId),
            inArray(consultations.status, ["requested", "confirmed"]),
          )
        : inArray(consultations.status, ["requested", "confirmed"]),
    );

  // Keyed by the slot start instant so a slot can never be double booked.
  return new Set(
    rows.map((row) => {
      if (row.slotStart) {
        return new Date(row.slotStart).toISOString();
      }
      // Legacy rows written before slot_start existed.
      const time = row.preferredTime.match(/(\d{1,2}:\d{2})/)?.[1] ?? row.preferredTime;
      return new Date(
        istMidnightUtc(row.preferredDate) + toMinutes(time) * 60_000,
      ).toISOString();
    }),
  );
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export type AvailabilityResult = {
  timezone: string;
  timezoneLabel: string;
  durationMinutes: number;
  generatedAt: string;
  days: AvailabilityDay[];
};

/**
 * Real availability: generated from the working calendar in IST and reduced by
 * the slots already requested in the database.
 */
export async function getAvailability(
  now: Date = new Date(),
): Promise<AvailabilityResult> {
  const dates = availableDates(now);
  const booked = await bookedKeys();
  const leadCutoff = now.getTime() + MIN_LEAD_MINUTES * 60_000;

  const days: AvailabilityDay[] = [];

  for (const date of dates) {
    const slots = slotsForDate(date).filter((slot) => {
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
    durationMinutes: CONSULTATION_DURATION_MINUTES,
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
  const slot = slotsForDate(date).find((candidate) => candidate.time === time);
  if (!slot) return { ok: false, reason: "invalid" };

  if (new Date(slot.start).getTime() < now.getTime() + MIN_LEAD_MINUTES * 60_000) {
    return { ok: false, reason: "unavailable" };
  }

  const booked = await bookedKeys();
  if (booked.has(new Date(slot.start).toISOString())) {
    return { ok: false, reason: "unavailable" };
  }

  return { ok: true, slot };
}
