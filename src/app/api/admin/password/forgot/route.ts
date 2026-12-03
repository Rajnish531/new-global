import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminUsers } from "@/lib/db/schema";
import { hashPassword, passwordProblems } from "@/lib/admin/password";
import { clientIp, logActivity, logLoginEvent } from "@/lib/admin/session";
import { fail, ok, readJson } from "@/lib/admin/guard";
import { allowRequest } from "@/lib/rate-limit";
import { adminShell, sendAdminEmail } from "@/lib/admin/mail";
import { absolutePath } from "@/lib/admin/site-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/admin/password/forgot
 * Requests a password reset link. The response never reveals whether an
 * address is registered.
 */
export async function POST(request: Request) {
  const requestHeaders = await headers();
  const ip = clientIp(requestHeaders);
  const userAgent = requestHeaders.get("user-agent") ?? "";

  if (!allowRequest(`admin-forgot:${ip}`, 5, 60 * 60 * 1000)) {
    return fail(
      "Too many reset requests from this device. Please try again later.",
      429,
    );
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);

  const email = String(
    (body.value as { email?: unknown }).email ?? "",
  )
    .trim()
    .toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Enter a valid email address.", 400);
  }

  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);
  const user = rows[0];

  if (user && user.status !== "suspended") {
    const token = randomBytes(32).toString("hex");
    await db
      .update(adminUsers)
      .set({
        resetToken: token,
        resetExpiresAt: new Date(Date.now() + 60 * 60 * 1000),
        updatedAt: new Date(),
      })
      .where(eq(adminUsers.id, user.id));

    const resetUrl = await absolutePath(`/admin/reset-password?token=${token}`);

    await sendAdminEmail({
      to: email,
      subject: "Reset your Global Infosoft admin password",
      html: adminShell(
        "Reset your admin password",
        `<p>Someone asked to reset the admin password for this account.</p>
         <p><a href="${resetUrl}" style="display:inline-block;background:#087ceb;color:#ffffff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600">Choose a new password</a></p>
         <p style="color:#6b7887;font-size:13px">This link works for one hour. If you did not request it, you can ignore this message — nothing has changed.</p>`,
      ),
    });

    await logLoginEvent({
      userId: user.id,
      email,
      event: "password_reset_requested",
      ip,
      userAgent,
    });
  }

  return ok({
    message:
      "If that address belongs to an admin account, a reset link is on its way.",
  });
}
