import { and, asc, desc, eq, gte, lte, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminUsers, bookings, siteSettings } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { integer, text } from "@/lib/admin/fields";
import { getBookingSettings } from "@/lib/booking-settings";
import { getAvailability } from "@/lib/availability";
import {
  BOOKING_STATUSES,
  isBookingStatus,
} from "@/lib/admin/booking-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/bookings — the consultation list with the real availability
 * calendar alongside it.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin("bookings.view");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const from = url.searchParams.get("from");
  const to = url.searchParams.get("to");

  const conditions = [];
  if (status && status !== "all" && isBookingStatus(status)) {
    conditions.push(eq(bookings.status, status));
  }
  if (from) {
    const date = new Date(from);
    if (!Number.isNaN(date.getTime())) conditions.push(gte(bookings.slotStart, date));
  }
  if (to) {
    const date = new Date(to);
    if (!Number.isNaN(date.getTime())) conditions.push(lte(bookings.slotStart, date));
  }

  const rows = await db
    .select()
    .from(bookings)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(bookings.slotStart))
    .limit(500);

  const staff = await db
    .select({ id: adminUsers.id, name: adminUsers.name })
    .from(adminUsers)
    .orderBy(asc(adminUsers.name));

  const settings = await getBookingSettings();
  const availability = await getAvailability();

  const counts = await db
    .select({ status: bookings.status, count: sql<number>`count(*)::int` })
    .from(bookings)
    .groupBy(bookings.status);

  const countByStatus: Record<string, number> = {};
  for (const row of counts) countByStatus[row.status] = row.count;

  return ok({
    bookings: rows,
    statuses: BOOKING_STATUSES,
    counts: countByStatus,
    staff,
    settings,
    availability: availability.days,
    timezoneLabel: availability.timezoneLabel,
  });
}

/**
 * PUT /api/admin/bookings/availability — change working days, hours, slot
 * length and blocked dates.
 */
export async function PUT(request: Request) {
  const guard = await requireAdmin("bookings.settings");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    workingDays?: unknown;
    startTime?: unknown;
    endTime?: unknown;
    durationMinutes?: unknown;
    intervalMinutes?: unknown;
    leadMinutes?: unknown;
    horizonDays?: unknown;
    blockedDates?: unknown;
  };

  const current = await getBookingSettings();

  const workingDays = Array.isArray(payload.workingDays)
    ? (payload.workingDays as unknown[])
        .map((day) => integer(day))
        .filter((day): day is number => day !== undefined && day >= 0 && day <= 6)
    : current.workingDays;

  if (!workingDays.length) {
    return fail("Choose at least one working day.", 400);
  }

  const blockedDates = Array.isArray(payload.blockedDates)
    ? (payload.blockedDates as unknown[])
        .map((date) => text(date, 10))
        .filter((date): date is string => Boolean(date && /^\d{4}-\d{2}-\d{2}$/.test(date)))
    : current.blockedDates;

  const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;
  const startTime = text(payload.startTime, 5);
  const endTime = text(payload.endTime, 5);
  if (startTime && !timePattern.test(startTime)) {
    return fail("The start time must look like 09:30.", 400);
  }
  if (endTime && !timePattern.test(endTime)) {
    return fail("The end time must look like 18:30.", 400);
  }

  const durationMinutes = integer(payload.durationMinutes) ?? current.durationMinutes;
  const intervalMinutes = integer(payload.intervalMinutes) ?? current.intervalMinutes;
  const leadMinutes = integer(payload.leadMinutes) ?? current.leadMinutes;
  const horizonDays = integer(payload.horizonDays) ?? current.horizonDays;

  if (durationMinutes < 5 || durationMinutes > 240) {
    return fail("A consultation must last between 5 and 240 minutes.", 400);
  }
  if (intervalMinutes < 5 || intervalMinutes > 240) {
    return fail("The gap between slots must be between 5 and 240 minutes.", 400);
  }
  if (leadMinutes < 0 || leadMinutes > 20160) {
    return fail("The minimum notice must be between 0 minutes and 14 days.", 400);
  }
  if (horizonDays < 1 || horizonDays > 180) {
    return fail("Availability can be published between 1 and 180 days ahead.", 400);
  }

  const next = {
    workingDays,
    startTime: startTime ?? "09:30",
    endTime: endTime ?? "18:30",
    durationMinutes,
    intervalMinutes,
    leadMinutes,
    horizonDays,
    blockedDates,
  };

  const rows: { key: string; value: unknown; label: string }[] = [
    { key: "booking_working_days", value: workingDays, label: "Working days" },
    { key: "booking_start_time", value: next.startTime, label: "First slot" },
    { key: "booking_end_time", value: next.endTime, label: "Last slot ends" },
    {
      key: "booking_duration_minutes",
      value: durationMinutes,
      label: "Consultation length",
    },
    {
      key: "booking_interval_minutes",
      value: intervalMinutes,
      label: "Gap between slots",
    },
    {
      key: "booking_lead_minutes",
      value: leadMinutes,
      label: "Minimum notice",
    },
    {
      key: "booking_horizon_days",
      value: horizonDays,
      label: "Days published ahead",
    },
    {
      key: "booking_blocked_dates",
      value: blockedDates,
      label: "Blocked dates",
    },
  ];

  for (const row of rows) {
    await db
      .insert(siteSettings)
      .values({
        key: row.key,
        value: row.value,
        group: "bookings",
        label: row.label,
        type: Array.isArray(row.value) ? "list" : typeof row.value,
        updatedBy: guard.user.id,
      })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: {
          value: row.value,
          label: row.label,
          updatedBy: guard.user.id,
          updatedAt: new Date(),
        },
      });
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated consultation availability",
    module: "bookings",
    entity: "settings",
    detail: `${workingDays.length} working days`,
  });

  return ok({ settings: await getBookingSettings() });
}
