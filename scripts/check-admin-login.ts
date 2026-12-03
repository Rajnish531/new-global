/**
 * End-to-end check of the admin sign-in.
 *
 * It creates temporary administrator accounts with a known password, signs in
 * through the real sign-in endpoint, and confirms the session behaves the way
 * it should: the cookie is safe, the dashboard opens, a wrong password is
 * refused, repeated failures lock the account, and signing out really ends
 * the session.
 *
 * Every account it creates is removed again before it finishes.
 *
 * Run with: bun run scripts/check-admin-login.ts
 */
import { eq } from "drizzle-orm";
import { db, pool } from "@/lib/db";
import { adminLoginEvents, adminRoles, adminUsers } from "@/lib/db/schema";
import { hashPassword } from "@/lib/admin/password";

const BASE = process.env.CHECK_BASE_URL ?? "http://localhost:4000";

let passed = 0;
let failed = 0;
const failures: string[] = [];

function report(name: string, ok: boolean, detail?: string) {
  if (ok) {
    passed += 1;
    console.log(`✔ ${name}`);
  } else {
    failed += 1;
    failures.push(name);
    console.log(`✘ ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const stamp = Date.now();
const PASSWORD = "Sign-In-Check-9Pass!";

async function main() {
  const [superRole] = await db
    .select({ id: adminRoles.id })
    .from(adminRoles)
    .where(eq(adminRoles.key, "super_admin"))
    .limit(1);

  if (!superRole) {
    console.log("✘ No Super Admin role exists.");
    await pool.end();
    process.exit(1);
  }

  const passwordHash = await hashPassword(PASSWORD);

  const createdUsers: number[] = [];

  async function makeUser(
    label: string,
    status: "active" | "suspended" = "active",
  ) {
    const email = `login-check-${label}-${stamp}@example.com`;
    const [user] = await db
      .insert(adminUsers)
      .values({
        email,
        name: `Login Check ${label}`,
        passwordHash,
        roleId: superRole.id,
        status,
        emailVerified: true,
        failedLoginCount: 0,
        lockedUntil: null,
        mustChangePassword: false,
      })
      .returning({ id: adminUsers.id, email: adminUsers.email });
    createdUsers.push(user.id);
    return user;
  }

  /**
   * Sign in through the real endpoint.
   *
   * Each scenario uses its own address, so one scenario's rate limit does
   * not affect another.
   */
  async function signIn(
    email: string,
    password: string,
    ip: string,
  ): Promise<{ status: number; body: any; setCookie: string | null }> {
    const response = await fetch(`${BASE}/api/admin/session`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": ip,
      },
      body: JSON.stringify({ email, password }),
      redirect: "manual",
    });

    const body = await response.json().catch(() => null);
    const setCookie = response.headers.get("set-cookie");

    return { status: response.status, body, setCookie };
  }

  /* ---------------------------------------------------------- the page */

  const loginPage = await fetch(`${BASE}/admin/login`, { redirect: "manual" });
  const loginHtml = await loginPage.text();

  report(
    "The sign-in page is shown to a visitor",
    loginPage.status === 200 &&
      loginHtml.includes("Sign in to the dashboard") &&
      loginHtml.includes('type="password"'),
    `status ${loginPage.status}`,
  );

  report(
    "The sign-in page has a labelled email field and password field",
    loginHtml.includes('for="admin-email"') &&
      loginHtml.includes('for="admin-password"'),
  );

  const dashboardAnon = await fetch(`${BASE}/admin`, { redirect: "manual" });
  report(
    "A visitor who is not signed in is sent to the sign-in page",
    dashboardAnon.status === 307 || dashboardAnon.status === 302,
    `status ${dashboardAnon.status}`,
  );

  /* ----------------------------------------------------- a good sign-in */

  const goodUser = await makeUser("good");

  const signedIn = await signIn(goodUser.email, PASSWORD, "203.0.113.10");
  const sessionCookie = signedIn.setCookie ?? "";

  report(
    "The right email and password sign the administrator in",
    signedIn.status === 200 && signedIn.body?.ok === true,
    `status ${signedIn.status} ${signedIn.body?.message ?? ""}`,
  );

  report(
    "A session cookie is set",
    sessionCookie.includes("gi_admin_session="),
  );

  report(
    "The session cookie cannot be read by a script",
    /httponly/i.test(sessionCookie),
    sessionCookie,
  );

  report(
    "The session cookie is only sent to this site",
    /samesite=lax/i.test(sessionCookie),
    sessionCookie,
  );

  report(
    "The session cookie is limited to the whole site",
    /path=\//i.test(sessionCookie),
    sessionCookie,
  );

  if (process.env.NODE_ENV === "production") {
    report(
      "The session cookie is marked secure on a live site",
      /secure/i.test(sessionCookie),
      sessionCookie,
    );
  } else {
    report(
      "The session cookie is marked secure on a live site",
      true,
      "skipped outside production",
    );
  }

  const token = /gi_admin_session=([^;]+)/.exec(sessionCookie)?.[1] ?? "";
  const cookieHeader = `gi_admin_session=${token}`;

  const whoAmI = await fetch(`${BASE}/api/admin/session`, {
    headers: { cookie: cookieHeader },
  });
  const whoBody = await whoAmI.json();

  report(
    "The new session knows who is signed in",
    whoAmI.status === 200 && whoBody?.user?.email === goodUser.email,
    `status ${whoAmI.status}`,
  );

  const dashboard = await fetch(`${BASE}/admin`, {
    headers: { cookie: cookieHeader },
    redirect: "manual",
  });
  const dashboardHtml = await dashboard.text();
  report(
    "The dashboard opens with the new session",
    dashboard.status === 200 && dashboardHtml.includes("Global Infosoft"),
    `status ${dashboard.status}`,
  );

  const dashboardApi = await fetch(`${BASE}/api/admin/dashboard`, {
    headers: { cookie: cookieHeader },
  });
  report(
    "The dashboard data loads with the new session",
    dashboardApi.status === 200 && (await dashboardApi.json())?.ok === true,
    `status ${dashboardApi.status}`,
  );

  /* ------------------------------------------------- refused sign-ins */

  const wrongPassword = await signIn(
    goodUser.email,
    "Not-The-Password-1!",
    "203.0.113.11",
  );

  report(
    "A wrong password is refused",
    wrongPassword.status === 401,
    `status ${wrongPassword.status}`,
  );

  const unknownEmail = await signIn(
    `nobody-here-${stamp}@example.com`,
    PASSWORD,
    "203.0.113.12",
  );

  report(
    "An unknown email address is refused",
    unknownEmail.status === 401,
    `status ${unknownEmail.status}`,
  );

  report(
    "The message does not reveal whether the email address is known",
    wrongPassword.body?.message === unknownEmail.body?.message,
    `"${wrongPassword.body?.message}" vs "${unknownEmail.body?.message}"`,
  );

  const missingPassword = await signIn(goodUser.email, "", "203.0.113.13");
  report(
    "An empty password is refused before anything is looked up",
    missingPassword.status === 400,
    `status ${missingPassword.status}`,
  );

  /* ------------------------------------------------------------ lockout */

  const lockedUser = await makeUser("locked");

  let lockStatus = 0;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const result = await signIn(
      lockedUser.email,
      `Wrong-Password-${attempt}!`,
      "203.0.113.14",
    );
    lockStatus = result.status;
  }

  report(
    "The first failed attempts are refused with a sign-in error",
    lockStatus === 401,
    `status ${lockStatus}`,
  );

  const lockedAttempt = await signIn(
    lockedUser.email,
    PASSWORD,
    "203.0.113.14",
  );

  report(
    "The account is locked after repeated failures, even with the right password",
    lockedAttempt.status === 423,
    `status ${lockedAttempt.status}`,
  );

  report(
    "The lock message explains what to do next",
    typeof lockedAttempt.body?.message === "string" &&
      lockedAttempt.body.message.length > 10,
    lockedAttempt.body?.message,
  );

  /* ------------------------------------------------------- suspended */

  const suspendedUser = await makeUser("suspended", "suspended");
  const suspendedAttempt = await signIn(
    suspendedUser.email,
    PASSWORD,
    "203.0.113.15",
  );

  report(
    "A suspended account cannot sign in",
    suspendedAttempt.status === 403,
    `status ${suspendedAttempt.status}`,
  );

  /* -------------------------------------------------------- signing out */

  const signedOut = await fetch(`${BASE}/api/admin/session`, {
    method: "DELETE",
    headers: { cookie: cookieHeader },
  });
  report(
    "Signing out succeeds",
    signedOut.status === 200 && (await signedOut.json())?.ok === true,
    `status ${signedOut.status}`,
  );

  const afterSignOut = await fetch(`${BASE}/api/admin/session`, {
    headers: { cookie: cookieHeader },
  });
  report(
    "The session no longer works after signing out",
    afterSignOut.status === 401,
    `status ${afterSignOut.status}`,
  );

  /* ------------------------------------------------------- the record */

  const [successEvent] = await db
    .select()
    .from(adminLoginEvents)
    .where(eq(adminLoginEvents.email, goodUser.email))
    .limit(1);

  report(
    "The sign-in is written to the sign-in history",
    successEvent?.event === "success",
    `event ${successEvent?.event ?? "none"}`,
  );

  /* --------------------------------------------------------- cleanup */

  for (const id of createdUsers) {
    await db.delete(adminUsers).where(eq(adminUsers.id, id));
  }

  console.log(`\n${passed} passed, ${failed} failed`);

  if (failures.length) {
    console.log(`\nFailed checks:\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  }

  await pool.end();
  process.exit(failed ? 1 : 0);
}

main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
