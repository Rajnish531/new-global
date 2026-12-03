import { Resend } from "resend";

/**
 * Admin transactional email.
 *
 * Secrets are read from the environment on the server only. If no key is
 * configured the helper reports that the message was not delivered so the
 * dashboard can show an honest status instead of pretending it was sent.
 */

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "Global Infosoft <onboarding@resend.dev>";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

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
      <p style="margin:0;color:#08c8d4;font-size:12px;letter-spacing:.14em;text-transform:uppercase">Global Infosoft admin</p>
      <h1 style="margin:6px 0 0;color:#ffffff;font-size:19px;font-weight:700">${escapeHtml(title)}</h1>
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

export async function sendAdminEmail(input: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ delivered: boolean; error?: string }> {
  const resend = getResend();

  if (!resend) {
    return {
      delivered: false,
      error:
        "RESEND_API_KEY is not configured on this deployment, so the email was not sent.",
    };
  }

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: [input.to],
      subject: input.subject,
      html: input.html,
      ...(input.replyTo ? { replyTo: input.replyTo } : {}),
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

export function adminShell(title: string, inner: string) {
  return shell(title, inner);
}
