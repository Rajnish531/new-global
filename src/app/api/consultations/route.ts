import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { consultations } from "@/lib/db/schema";
import {
  consultationSchema,
  fieldErrors,
} from "@/lib/enquiry-schema";
import { checkSlot, CONSULTATION_TIMEZONE_LABEL } from "@/lib/availability";
import { sendConsultationNotification } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FORM_SECONDS = 3;

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "23505"
  );
}

function reference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `GI-C${stamp}${rand}`;
}

export async function POST(request: Request) {
  const ip = clientKey(request, "local");

  if (!allowRequest(`consultation:${ip}`)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Several consultation requests came from this connection in a short time. Please try again shortly, or email info@globalinfosofts.com.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not read that request." },
      { status: 400 },
    );
  }

  const parsed = consultationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: fieldErrors(parsed.error),
      },
      { status: 400 },
    );
  }

  const input = parsed.data;

  if (input.website) {
    return NextResponse.json({ ok: true, reference: reference() });
  }

  if (
    typeof input.startedAt === "number" &&
    Date.now() - input.startedAt < MIN_FORM_SECONDS * 1000
  ) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "That request looked a little too fast. Please try again, or email us at info@globalinfosofts.com.",
      },
      { status: 400 },
    );
  }

  const ref = reference();

  // The slot must genuinely exist in the IST working calendar and must still be free.
  const slot = await checkSlot(input.preferredDate, input.preferredTime);

  if (!slot.ok) {
    return NextResponse.json(
      {
        ok: false,
        message:
          slot.reason === "invalid"
            ? "That time is not one of our consultation slots. Please pick another."
            : "That slot has just been taken or is too close to the current time. Please choose another.",
        errors: { preferredTime: "Please choose a different slot." },
      },
      { status: 409 },
    );
  }

  let consultationId: number;

  try {
    const [inserted] = await db
      .insert(consultations)
      .values({
        fullName: input.fullName,
        email: input.email.toLowerCase(),
        company: input.company || null,
        country: input.country || null,
        service: input.service,
        preferredDate: slot.slot.date,
        preferredTime: slot.slot.time,
        slotStart: new Date(slot.slot.start),
        timezone: CONSULTATION_TIMEZONE_LABEL,
        notes: input.notes || null,
        status: "requested",
      })
      .returning({ id: consultations.id });

    consultationId = inserted.id;
  } catch (error) {
    // The unique index on slot_start catches a double booking that slipped past
    // the availability check (two people submitting the same slot at once).
    if (isUniqueViolation(error)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "That slot was taken a moment ago. Please choose another available time.",
          errors: { preferredTime: "Please choose a different slot." },
        },
        { status: 409 },
      );
    }

    console.error("[consultation] database write failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not save that request just now. Please email info@globalinfosofts.com and we will arrange a time with you directly.",
      },
      { status: 500 },
    );
  }

  const notification = await sendConsultationNotification({
    reference: ref,
    fullName: input.fullName,
    email: input.email,
    company: input.company,
    country: input.country,
    service: input.service,
    preferredDate: slot.slot.date,
    preferredTime: slot.slot.istLabel,
    timezone: CONSULTATION_TIMEZONE_LABEL,
    notes: input.notes,
  });

  await db
    .update(consultations)
    .set({
      emailDelivered: notification.delivered,
      emailError: notification.error ?? null,
    })
    .where(eq(consultations.id, consultationId));

  if (!notification.delivered) {
    console.warn("[consultation] email not delivered", notification.error);
  }

  return NextResponse.json({
    ok: true,
    reference: ref,
    message:
      "Your consultation request is saved. We will confirm the exact time by email within one business day.",
  });
}
