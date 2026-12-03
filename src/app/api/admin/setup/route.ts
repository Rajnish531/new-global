import { headers } from "next/headers";
import { eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminRoles, adminUsers } from "@/lib/db/schema";
import { hashPassword, passwordProblems } from "@/lib/admin/password";
import {
  clientIp,
  logActivity,
  logLoginEvent,
} from "@/lib/admin/session";
import { fail, ok, readJson } from "@/lib/admin/guard";
import { allowRequest } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/admin/setup
 *
 * Creates the first Super Admin account. This route only works while there
 * are no admin accounts at all, so it cannot be used to add a second
 * privileged user later.
 */
export async function POST(request: Request) {
  const requestHeaders = await headers();
  const ip = clientIp(requestHeaders);
  const userAgent = requestHeaders.get("user-agent") ?? "";

  if (!allowRequest(`admin-setup:${ip}`, 5, 60 * 60 * 1000)) {
    return fail(
      "Setup has been attempted too many times from this device. Try again later.",
      429,
    );
  }

  const existing = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(adminUsers);

  if ((existing[0]?.count ?? 0) > 0) {
    return fail(
      "Setup has already been completed. Sign in with your admin account.",
      409,
    );
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);

  const payload = body.value as {
    name?: unknown;
    email?: unknown;
    password?: unknown;
    confirmPassword?: unknown;
  };

  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim().toLowerCase();
  const password = String(payload.password ?? "");
  const confirmPassword = String(payload.confirmPassword ?? "");

  if (!name) return fail("Enter your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Enter a valid email address.", 400);
  }
  if (password !== confirmPassword) {
    return fail("The two passwords do not match.", 400);
  }

  const problems = passwordProblems(password);
  if (problems.length) {
    return fail(`Password not accepted. ${problems.join(" ")}`, 400);
  }

  const roles = await db
    .select()
    .from(adminRoles)
    .where(eq(adminRoles.key, "super_admin"))
    .limit(1);
  const role = roles[0];
  if (!role) {
    return fail(
      "The Super Admin role is missing. Run the database seed and try again.",
      500,
    );
  }

  const [created] = await db
    .insert(adminUsers)
    .values({
      email,
      name,
      passwordHash: await hashPassword(password),
      roleId: role.id,
      status: "active",
      emailVerified: true,
      mustChangePassword: false,
    })
    .returning();

  await logLoginEvent({
    userId: created.id,
    email,
    event: "success",
    ip,
    userAgent,
  });
  await logActivity({
    userId: created.id,
    userEmail: email,
    action: "Created the first Super Admin account",
    module: "users",
    ip,
  });

  return ok({ created: true, email });
}

/** GET /api/admin/setup — is setup still required? */
export async function GET() {
  const existing = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(adminUsers);

  return ok({ required: (existing[0]?.count ?? 0) === 0 });
}
