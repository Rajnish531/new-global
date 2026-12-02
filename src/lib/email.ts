import { Resend } from "resend";

export type EnquiryEmail = {
  reference: string;
  fullName: string;
  email: string;
  company: string;
  country: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  preferredContact: string;
  attachment?: {
    fileName: string;
    contentType: string;
    sizeBytes: number;
    base64: string;
  };
};

export type ConsultationEmail = {
  reference: string;
  fullName: string;
  email: string;
  company: string;
  country: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  notes: string;
};

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "Global Infosoft <onboarding@resend.dev>";
const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "info@globalinfosofts.com";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const line = (label: string, value: string) =>
  value ? `<p style="margin:0 0 6px"><strong>${label}:</strong> ${escapeHtml(value)}</p>` : "";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shell(title: string, inner: string) {
  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:#f3f5f7;padding:24px">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e3e8ef;border-radius:12px;overflow:hidden">
    <div style="background:#080b10;padding:20px 24px">
      <p style="margin:0;color:#08c8d4;font-size:12px;letter-spacing:.14em;text-transform:uppercase">Global Infosoft</p>
      <h1 style="margin:6px 0 0;color:#ffffff;font-size:19px;font-weight:700">${title}</h1>
    </div>
    <div style="padding:24px;color:#25313f;font-size:14.5px;line-height:1.65">
      ${inner}
    </div>
    <div style="padding:16px 24px;border-top:1px solid #e3e8ef;color:#6b7887;font-size:12px">
      Sent by globalinfosofts.com &middot; Jamshedpur, Jharkhand, India
    </div>
  </div>
</div>`;
}

async function deliver(input: {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer }[];
}): Promise<{ delivered: boolean; error?: string }> {
  const resend = getResend();

  if (!resend) {
    return {
      delivered: false,
      error:
        "RESEND_API_KEY is not configured — the enquiry was stored but no email was sent.",
    };
  }

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      subject: input.subject,
      html: input.html,
      ...(input.replyTo ? { replyTo: input.replyTo } : {}),
      ...(input.attachments?.length ? { attachments: input.attachments } : {}),
    });

    if (result.error) {
      return { delivered: false, error: result.error.message };
    }
    return { delivered: true };
  } catch (error) {
    return {
      delivered: false,
      error: error instanceof Error ? error.message : "Unknown email error",
    };
  }
}

export async function sendEnquiryNotification(
  enquiry: EnquiryEmail,
): Promise<{ delivered: boolean; error?: string }> {
  const body = shell(
    `New project enquiry — ${enquiry.service}`,
    `
      ${line("Reference", enquiry.reference)}
      ${line("Name", enquiry.fullName)}
      ${line("Email", enquiry.email)}
      ${line("Company", enquiry.company)}
      ${line("Country", enquiry.country)}
      ${line("Phone", enquiry.phone)}
      ${line("Service", enquiry.service)}
      ${line("Budget", enquiry.budget)}
      ${line("Timeline", enquiry.timeline)}
      ${line("Preferred contact", enquiry.preferredContact)}
      <p style="margin:16px 0 6px"><strong>Project details</strong></p>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(enquiry.description)}</p>
      ${
        enquiry.attachment
          ? `<p style="margin:16px 0 0;color:#6b7887;font-size:13px">Attachment: ${escapeHtml(
              enquiry.attachment.fileName,
            )} (${Math.round(enquiry.attachment.sizeBytes / 1024)} KB)</p>`
          : ""
      }
    `,
  );

  return deliver({
    subject: `[Enquiry ${enquiry.reference}] ${enquiry.service} — ${enquiry.fullName}`,
    html: body,
    replyTo: enquiry.email,
    attachments: enquiry.attachment
      ? [
          {
            filename: enquiry.attachment.fileName,
            content: Buffer.from(enquiry.attachment.base64, "base64"),
          },
        ]
      : undefined,
  });
}

export async function sendConsultationNotification(
  booking: ConsultationEmail,
): Promise<{ delivered: boolean; error?: string }> {
  const body = shell(
    "Consultation request",
    `
      ${line("Reference", booking.reference)}
      ${line("Name", booking.fullName)}
      ${line("Email", booking.email)}
      ${line("Company", booking.company)}
      ${line("Country", booking.country)}
      ${line("Service", booking.service)}
      ${line("Preferred date", booking.preferredDate)}
      ${line("Preferred time", booking.preferredTime)}
      ${line("Timezone", booking.timezone)}
      ${line("Notes", booking.notes)}
      <p style="margin:16px 0 0;color:#6b7887;font-size:13px">
        This request has been logged. We will confirm the slot by email within one business day.
      </p>
    `,
  );

  return deliver({
    subject: `[Consultation ${booking.reference}] ${booking.service} — ${booking.fullName}`,
    html: body,
    replyTo: booking.email,
  });
}
