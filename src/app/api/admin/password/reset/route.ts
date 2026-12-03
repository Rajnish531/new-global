import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminUsers } from "@/lib/db/schema";
import { hashPassword, passwordProblems } from "@/lib/admin/password";
import { clientIp, logActivity, logLoginEvent } from "@/lib/admin/session";
import { fail, ok, readJson } from "@/lib/admin/guard";
import { allowRequest } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/admin/password/reset
 * Completes a password reset using the token from the emailed link.
 */
export async function POST(request: Request) {
  const requestHeaders = await headers();
  const ip = clientIp(requestHeaders);

  if (!allowRequest(`admin-reset:${ip}`, 10, 60 * 60 * 1000)) {
    return fail("Too many attempts. Please request a new link and try again.", 429);
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);

  const payload = body.value as {
    token?: unknown;
    password?: unknown;
    confirmPassword?: unknown;
  };

  const token = String(payload.token ?? "");
  const password = String(payload.password ?? "");
  const confirmPassword = String(payload.confirmPassword ?? "");

  if (!token) return fail("This reset link is not valid.", 400);
  if (password !== confirmPassword) {
    return fail("The two passwords do not match.", 400);
  }

  const problems = passwordProblems(password);
  if (problems.length) {
    return fail(`Password not accepted. ${problems.join(" ")}`, 400);
  }

  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.resetToken, token))
    .limit(1);
  const user = rows[0];

  if (!user || !user.resetExpiresAt || user.resetExpiresAt.getTime() < Date.now()) {
    return fail(
      "This reset link has expired or has already been used. Request a new one.",
      400,
    );
  }

  await db
    .update(adminUsers)
    .set({
      passwordHash: await hashPassword(password),
      resetToken: null,
      resetExpiresAt: null,
      failedLoginCount: 0,
      lockedUntil: null,
      mustChangePassword: false,
      updatedAt: new Date(),
    })
    .where(eq(adminUsers.id, user.id));

  await logLoginEvent({
    userId: user.id,
    email: user.email,
    event: "password_reset_completed",
    ip,
    userAgent: requestHeaders.get("user-agent") ?? "",
  });
  await logActivity({
    userId: user.id,
    userEmail: user.email,
    action: "Reset their password",
    module: "users",
    ip,
  });

  return ok({ message: "Your password has been changed. You can sign in now." });
}
