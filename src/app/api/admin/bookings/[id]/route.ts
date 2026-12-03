import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { bookings } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { integer, text } from "@/lib/admin/fields";
import { isBookingStatus } from "@/lib/admin/booking-status";
import { checkSlot } from "@/lib/availability";
import { adminShell, sendAdminEmail } from "@/lib/admin/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

/** GET /api/admin/bookings/[id] — one booking. */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("bookings.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const bookingId = Number(id);
  if (!Number.isFinite(bookingId)) {
    return fail("That booking could not be found.", 404);
  }

  const [booking] = await db
    .select()
    .from(bookings)
    .where(eq(bookings.id, bookingId))
    .limit(1);

  if (!booking) return fail("That booking could not be found.", 404);
  return ok({ booking });
}

/**
 * PATCH /api/admin/bookings/[id] — confirm, reschedule, cancel or assign a
 * booking. A slot can never be double booked: the move is checked against the
 * live calendar and the database holds a unique index.
 */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("bookings.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const bookingId = Number(id);
  if (!Number.isFinite(bookingId)) {
    return fail("That booking could not be found.", 404);
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    status?: unknown;
    slotStart?: unknown;
    date?: unknown;
    time?: unknown;
    assignedTo?: unknown;
    notes?: unknown;
  };

  const [booking] = await db
    .select()
    .from(bookings)
    .where(eq(bookings.id, bookingId))
    .limit(1);
  if (!booking) return fail("That booking could not be found.", 404);

  const updates: Partial<typeof bookings.$inferInsert> = {};

  if (payload.status !== undefined) {
    if (!isBookingStatus(payload.status)) {
      return fail("That status is not one of the booking stages.", 400);
    }
    updates.status = payload.status;
  }

  if (payload.assignedTo !== undefined) {
    if (payload.assignedTo === null || payload.assignedTo === "") {
      updates.assignedTo = null;
    } else {
      const staffId = integer(payload.assignedTo);
      if (staffId === undefined) {
        return fail("That team member could not be found.", 400);
      }
      updates.assignedTo = staffId;
    }
  }

  if (payload.notes !== undefined) {
    updates.notes = text(payload.notes, 4000) ?? null;
  }

  let notify: { subject: string; body: string } | null = null;

  const wantsMove =
    payload.slotStart !== undefined ||
    (payload.date !== undefined && payload.time !== undefined);

  if (wantsMove) {
    let slotStart: Date | null = null;

    if (payload.slotStart !== undefined) {
      const date = new Date(String(payload.slotStart));
      if (Number.isNaN(date.getTime())) {
        return fail("That date and time could not be read.", 400);
      }
      slotStart = date;
    } else {
      const date = text(payload.date, 10);
      const time = text(payload.time, 5);
      if (!date || !time) {
        return fail("Choose the new date and time.", 400);
      }
      const check = await checkSlot(date, time);
      if (!check.ok) {
        return fail(
          check.reason === "invalid"
            ? "That time is not one of the consultation slots. Please pick another."
            : "That slot has just been taken. Please choose another time.",
          409,
        );
      }
      slotStart = new Date(check.slot.start);
    }

    if (!slotStart) return fail("Choose the new date and time.", 400);

    const clash = await db
      .select({ id: bookings.id })
      .from(bookings)
      .where(
        and(
          eq(bookings.slotStart, slotStart),
          inArray(bookings.status, ["requested", "confirmed"]),
        ),
      )
      .limit(1);

    if (clash.length && clash[0].id !== bookingId) {
      return fail("That slot is already booked. Please choose another time.", 409);
    }

    updates.slotStart = slotStart;
    updates.status = "rescheduled";

    const when = new Intl.DateTimeFormat("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(slotStart);

    notify = {
      subject: "Your consultation has been rescheduled",
      body: `We have moved your consultation to ${when} (IST). Please reply to this email if that time no longer suits you.`,
    };
  }

  if (!Object.keys(updates).length) {
    return fail("There was nothing to change.", 400);
  }

  updates.updatedAt = new Date();

  const [updated] = await db
    .update(bookings)
    .set(updates)
    .where(eq(bookings.id, bookingId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: wantsMove ? "Rescheduled consultation" : "Updated consultation",
    module: "bookings",
    entity: "booking",
    entityId: String(bookingId),
    detail: updates.status ?? "",
  });

  let emailSent = false;
  if (notify) {
    const result = await sendAdminEmail({
      to: booking.email,
      subject: notify.subject,
      html: adminShell(
        notify.subject,
        `<p style="margin:0 0 14px">Hello ${booking.fullName.replace(/[<>&]/g, "")},</p><p style="margin:0 0 14px">${notify.body}</p><p style="margin:0">Kind regards,<br />Global Infosoft</p>`,
      ),
    });
    emailSent = result.delivered;
  }

  return ok({ booking: updated, emailSent });
}
