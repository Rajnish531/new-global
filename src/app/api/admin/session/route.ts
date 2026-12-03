import { cookies, headers } from "next/headers";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminSessions, adminUsers } from "@/lib/db/schema";
import { verifyPassword } from "@/lib/admin/password";
import { verifyTotp } from "@/lib/admin/totp";
import {
  ADMIN_COOKIE_NAME,
  LOCKOUT_SECONDS,
  LOCKOUT_THRESHOLD,
  SESSION_ABSOLUTE_TIMEOUT_SECONDS,
  clientIp,
  createSession,
  getSessionUser,
  logActivity,
  logLoginEvent,
  revokeSession,
  sessionTokenHash,
} from "@/lib/admin/session";
import { fail, ok, readJson } from "@/lib/admin/guard";
import { allowRequest } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LOGIN_LIMIT = 10;
const LOGIN_WINDOW_MS = 10 * 60 * 1000;

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_ABSOLUTE_TIMEOUT_SECONDS,
  };
}

/** POST /api/admin/session — sign in. */
export async function POST(request: Request) {
  const requestHeaders = await headers();
  const ip = clientIp(requestHeaders);
  const userAgent = requestHeaders.get("user-agent") ?? "";

  if (!allowRequest(`admin-login:${ip}`, LOGIN_LIMIT, LOGIN_WINDOW_MS)) {
    return fail(
      "Too many sign-in attempts. Please wait ten minutes before trying again.",
      429,
    );
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);

  const payload = body.value as {
    email?: unknown;
    password?: unknown;
    code?: unknown;
  };

  const email = String(payload.email ?? "").trim().toLowerCase();
  const password = String(payload.password ?? "");
  const code = String(payload.code ?? "").trim();

  if (!email || !password) {
    return fail("Enter your email address and password.", 400);
  }

  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);
  const user = rows[0];

  const genericFailure = fail(
    "Those sign-in details were not recognised. Check the email address and password, then try again.",
    401,
  );

  if (!user) {
    await logLoginEvent({ email, event: "failure", ip, userAgent });
    return genericFailure;
  }

  if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
    await logLoginEvent({
      userId: user.id,
      email,
      event: "locked",
      ip,
      userAgent,
    });
    const minutes = Math.max(
      1,
      Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000),
    );
    return fail(
      `This account is temporarily locked after several failed attempts. Try again in about ${minutes} minute${minutes === 1 ? "" : "s"}, or reset your password.`,
      423,
    );
  }

  if (user.status === "suspended") {
    return fail(
      "This account has been suspended. Ask a Super Admin to restore access.",
      403,
    );
  }

  const passwordValid = await verifyPassword(password, user.passwordHash);

  if (!passwordValid) {
    await recordFailedLogin(user.id, email, ip, userAgent);
    return genericFailure;
  }

  const store = await cookies();

  // A two-factor code is only accepted for a user who has already proved
  // their password on a previous, short-lived step.
  if (user.twoFactorEnabled) {
    if (!code) {
      const challenge = await createSession(user.id, ip, userAgent);
      store.set("gi_admin_2fa", challenge.token, {
        ...cookieOptions(),
        maxAge: 5 * 60,
      });
      await logLoginEvent({
        userId: user.id,
        email,
        event: "two_factor_required",
        ip,
        userAgent,
      });
      return ok({ requiresTwoFactor: true });
    }

    const challengeToken = store.get("gi_admin_2fa")?.value;
    if (!challengeToken) {
      return fail(
        "Your two-factor step expired. Please sign in again from the start.",
        401,
      );
    }

    const challenge = await db
      .select()
      .from(adminSessions)
      .where(
        and(
          eq(adminSessions.id, sessionTokenHash(challengeToken)),
          eq(adminSessions.userId, user.id),
          isNull(adminSessions.revokedAt),
          gt(adminSessions.expiresAt, new Date()),
        ),
      )
      .limit(1);

    if (!challenge.length || !verifyTotp(user.twoFactorSecret ?? "", code)) {
      await logLoginEvent({
        userId: user.id,
        email,
        event: "two_factor_failed",
        ip,
        userAgent,
      });
      return fail("That verification code was not accepted.", 401);
    }

    await revokeSession(challengeToken);
    store.delete("gi_admin_2fa");
  }

  await db
    .update(adminUsers)
    .set({
      failedLoginCount: 0,
      lockedUntil: null,
      lastLoginAt: new Date(),
      lastLoginIp: ip,
      updatedAt: new Date(),
    })
    .where(eq(adminUsers.id, user.id));

  const session = await createSession(user.id, ip, userAgent);
  store.set(ADMIN_COOKIE_NAME, session.token, cookieOptions());

  await logLoginEvent({
    userId: user.id,
    email,
    event: "success",
    ip,
    userAgent,
  });
  await logActivity({
    userId: user.id,
    userEmail: email,
    action: "Signed in",
    module: "auth",
    ip,
  });

  return ok({
    requiresTwoFactor: false,
    mustChangePassword: user.mustChangePassword,
    twoFactorEnabled: user.twoFactorEnabled,
  });
}

/** DELETE /api/admin/session — sign out. */
export async function DELETE() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  if (token) {
    await revokeSession(token);
    await logActivity({ action: "Signed out", module: "auth" });
  }
  store.delete(ADMIN_COOKIE_NAME);
  store.delete("gi_admin_2fa");
  return ok({});
}

/** GET /api/admin/session — who am I. */
export async function GET() {
  const user = await getSessionUser();
  if (!user) return fail("Not signed in.", 401);
  return ok({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.roleName,
      roleKey: user.roleKey,
      permissions: user.permissions,
      twoFactorEnabled: user.twoFactorEnabled,
      mustChangePassword: user.mustChangePassword,
    },
  });
}

async function recordFailedLogin(
  userId: number,
  email: string,
  ip: string,
  userAgent: string,
) {
  const rows = await db
    .select({ failedLoginCount: adminUsers.failedLoginCount })
    .from(adminUsers)
    .where(eq(adminUsers.id, userId))
    .limit(1);

  const count = (rows[0]?.failedLoginCount ?? 0) + 1;
  const locked = count >= LOCKOUT_THRESHOLD;

  await db
    .update(adminUsers)
    .set({
      failedLoginCount: count,
      lockedUntil: locked
        ? new Date(Date.now() + LOCKOUT_SECONDS * 1000)
        : null,
      updatedAt: new Date(),
    })
    .where(eq(adminUsers.id, userId));

  await logLoginEvent({
    userId,
    email,
    event: locked ? "locked" : "failure",
    ip,
    userAgent,
  });
}
