/**
 * Renders every admin screen and checks it loads without a server error.
 *
 * It signs in as the existing Super Admin by creating a session row
 * directly, then requests each admin page with that session cookie and
 * looks for a Next.js error marker or a missing screen title.
 *
 * Run with: bun run scripts/check-admin-pages.ts
 */
import { eq } from "drizzle-orm";
import { db, pool } from "@/lib/db";
import { adminUsers, adminRoles } from "@/lib/db/schema";
import { createSession, ADMIN_COOKIE_NAME } from "@/lib/admin/session";

const BASE = process.env.CHECK_BASE_URL ?? "http://localhost:4000";

let passed = 0;
let failed = 0;

function report(name: string, ok: boolean, detail?: string) {
  if (ok) {
    passed += 1;
    console.log(`✔ ${name}`);
  } else {
    failed += 1;
    console.log(`✘ ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

/** The screen title each page is expected to show. */
const PAGES: [string, string][] = [
  ["/admin", "Dashboard"],
  ["/admin/pages", "Pages"],
  ["/admin/services", "Services"],
  ["/admin/industries", "Industries"],
  ["/admin/blog", "Blog"],
  ["/admin/portfolio", "Portfolio"],
  ["/admin/faqs", "Questions"],
  ["/admin/media", "Media"],
  ["/admin/leads", "Leads"],
  ["/admin/bookings", "Consultations"],
  ["/admin/navigation", "Navigation"],
  ["/admin/settings", "Site settings"],
  ["/admin/seo", "SEO"],
  ["/admin/integrations", "Integrations"],
  ["/admin/users", "Users"],
  ["/admin/activity", "Activity log"],
  ["/admin/backups", "Backups"],
  ["/admin/analytics", "Reports"],
];

async function main() {
  const [user] = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .innerJoin(adminRoles, eq(adminUsers.roleId, adminRoles.id))
    .where(eq(adminRoles.key, "super_admin"))
    .limit(1);

  if (!user) {
    console.log("✘ No Super Admin account exists.");
    await pool.end();
    process.exit(1);
  }

  const { token } = await createSession(user.id, "127.0.0.1", "admin-page-check");
  const cookie = `${ADMIN_COOKIE_NAME}=${token}`;

  for (const [path, expectedTitle] of PAGES) {
    const response = await fetch(`${BASE}${path}`, {
      headers: { cookie },
      redirect: "manual",
    });
    const html = await response.text();

    const redirected = response.status >= 300 && response.status < 400;
    const serverError = html.includes("Application error");
    const hasTitle = html.includes(expectedTitle);
    const hasAdminShell = html.includes("/admin/leads") || html.includes("Dashboard");

    report(
      `GET ${path} renders the "${expectedTitle}" screen`,
      response.status === 200 && !serverError && hasTitle && hasAdminShell,
      `status ${response.status}${redirected ? " (redirected)" : ""}${
        serverError ? " (server error)" : ""
      }${hasTitle ? "" : " (title missing)"}`,
    );
  }

  // The public chrome must not leak into the dashboard.
  const adminHtml = await (await fetch(`${BASE}/admin`, { headers: { cookie } })).text();
  const homeHtml = await (await fetch(`${BASE}/`)).text();

  const publicHeaderMarker = "Global Infosoft</span>";
  report(
    "Public site header does not appear on the dashboard",
    adminHtml.includes("/admin/leads") && !adminHtml.includes("/sitemap.xml"),
    "dashboard should not link the public sitemap",
  );

  report(
    "Public homepage still shows the site header",
    homeHtml.includes("Global Infosoft"),
  );

  // A signed-out visitor must be sent to the login page.
  const signedOut = await fetch(`${BASE}/admin/leads`, { redirect: "manual" });
  report(
    "Signed-out visitor is redirected away from the dashboard",
    signedOut.status >= 300 && signedOut.status < 400,
    `status ${signedOut.status}`,
  );

  console.log(`\n${passed} passed, ${failed} failed`);

  await pool.end();
  process.exit(failed ? 1 : 0);
}

main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
