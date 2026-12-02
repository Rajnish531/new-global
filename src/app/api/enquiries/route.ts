import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { enquiries, enquiryAttachments } from "@/lib/db/schema";
import {
  enquirySchema,
  fieldErrors,
  type EnquiryInput,
} from "@/lib/enquiry-schema";
import { sendEnquiryNotification } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FORM_SECONDS = 3;

function reference() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `GI-${stamp}${rand}`;
}

export async function POST(request: Request) {
  const ip = clientKey(request, "local");
  const key = `enquiry:${ip}`;

  if (!allowRequest(key)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We have received several enquiries from this connection in a short time. Please wait a few minutes, or email us directly at info@globalinfosofts.com.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "We could not read that submission." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);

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

  const input: EnquiryInput = parsed.data;

  // Honeypot: a real person never fills a hidden field.
  if (input.website) {
    return NextResponse.json({ ok: true, reference: reference() });
  }

  // Timing check: a submission completed in under a few seconds is automated.
  if (
    typeof input.startedAt === "number" &&
    Date.now() - input.startedAt < MIN_FORM_SECONDS * 1000
  ) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "That submission looked a little too fast. Please try again, or email us at info@globalinfosofts.com.",
      },
      { status: 400 },
    );
  }

  const ref = reference();

  let enquiryId: number;

  try {
    const [inserted] = await db
      .insert(enquiries)
      .values({
        fullName: input.fullName,
        email: input.email.toLowerCase(),
        company: input.company || null,
        country: input.country || null,
        phone: input.phone || null,
        service: input.service,
        budget: input.budget || null,
        timeline: input.timeline || null,
        description: input.description,
        preferredContact: input.preferredContact || null,
        sourceIp: ip === "local" ? null : ip,
        status: "new",
      })
      .returning({ id: enquiries.id });

    enquiryId = inserted.id;

    if (input.attachment) {
      await db.insert(enquiryAttachments).values({
        enquiryId,
        fileName: input.attachment.fileName,
        contentType: input.attachment.contentType,
        sizeBytes: input.attachment.sizeBytes,
        data: input.attachment.data,
      });
    }
  } catch (error) {
    console.error("[enquiry] database write failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not save your enquiry just now. Please email info@globalinfosofts.com and we will pick it up straight away.",
      },
      { status: 500 },
    );
  }

  const notification = await sendEnquiryNotification({
    reference: ref,
    fullName: input.fullName,
    email: input.email,
    company: input.company,
    country: input.country,
    phone: input.phone,
    service: input.service,
    budget: input.budget,
    timeline: input.timeline,
    description: input.description,
    preferredContact: input.preferredContact,
    attachment: input.attachment
      ? {
          fileName: input.attachment.fileName,
          contentType: input.attachment.contentType,
          sizeBytes: input.attachment.sizeBytes,
          base64: input.attachment.data,
        }
      : undefined,
  });

  if (!notification.delivered) {
    console.warn("[enquiry] email not delivered", notification.error);
    await db
      .update(enquiries)
      .set({ emailDelivered: false, emailError: notification.error ?? null })
      .where(eqId(enquiryId));
  } else {
    await db
      .update(enquiries)
      .set({ emailDelivered: true, emailError: null })
      .where(eqId(enquiryId));
  }

  return NextResponse.json({
    ok: true,
    reference: ref,
    emailDelivered: notification.delivered,
    message: notification.delivered
      ? "Thank you — your enquiry has been saved and emailed to our team. We reply to every project within one business day."
      : "Thank you — your enquiry has been saved and our team has it in our project system. We reply to every project within one business day.",
  });
}

function eqId(id: number) {
  return eq(enquiries.id, id);
}
