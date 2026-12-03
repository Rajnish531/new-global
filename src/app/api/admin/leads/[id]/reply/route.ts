import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { enquiries } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";
import { adminShell, sendAdminEmail } from "@/lib/admin/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * POST /api/admin/leads/[id]/reply — reply to an enquiry by email.
 *
 * The message is sent from the server so no mail credentials ever reach the
 * browser. If no mail provider is configured the dashboard says so rather
 * than claiming the reply was sent.
 */
export async function POST(request: Request, context: RouteContext) {
  const guard = await requireAdmin("leads.reply");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) return fail("That enquiry could not be found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as { subject?: unknown; message?: unknown };

  const subject = text(payload.subject, 200);
  const message = text(payload.message, 8000);
  if (!subject) return fail("Add a subject line for the reply.", 400);
  if (!message) return fail("Write the reply before sending it.", 400);

  const [lead] = await db
    .select()
    .from(enquiries)
    .where(eq(enquiries.id, leadId))
    .limit(1);
  if (!lead) return fail("That enquiry could not be found.", 404);

  const paragraphs = message
    .split(/\n{2,}/)
    .map((part) => `<p style="margin:0 0 14px">${part
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br />")}</p>`)
    .join("");

  const result = await sendAdminEmail({
    to: lead.email,
    subject,
    html: adminShell(
      `Re: your enquiry`,
      `<p style="margin:0 0 14px">Hello ${lead.fullName.replace(/[<>&]/g, "")},</p>${paragraphs}<p style="margin:20px 0 0">Kind regards,<br />Global Infosoft</p>`,
    ),
    replyTo: process.env.CONTACT_TO_EMAIL ?? undefined,
  });

  if (!result.delivered) {
    return fail(
      result.error ??
        "The email could not be sent. Check the mail provider settings.",
      502,
    );
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Replied to enquiry",
    module: "leads",
    entity: "enquiry",
    entityId: String(leadId),
    detail: subject,
  });

  return ok({ sent: true });
}
