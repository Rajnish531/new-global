import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { consultations } from "@/lib/db/schema";
import {
  consultationSchema,
  fieldErrors,
} from "@/lib/enquiry-schema";
import { sendConsultationNotification } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FORM_SECONDS = 3;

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
        preferredDate: input.preferredDate,
        preferredTime: input.preferredTime,
        timezone: input.timezone || "UTC",
        notes: input.notes || null,
        status: "requested",
      })
      .returning({ id: consultations.id });

    consultationId = inserted.id;
  } catch (error) {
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
    preferredDate: input.preferredDate,
    preferredTime: input.preferredTime,
    timezone: input.timezone,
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
