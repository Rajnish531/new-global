/**
 * End-to-end check of the admin API.
 *
 * It signs in as the existing Super Admin by creating a session row
 * directly, then calls every admin API with that session cookie. Nothing is
 * printed except the pass/fail line for each check, and no secrets are shown.
 *
 * Run with: bun run scripts/check-admin-api.ts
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

async function main() {
  const [user] = await db
    .select({
      id: adminUsers.id,
      email: adminUsers.email,
      status: adminUsers.status,
      roleKey: adminRoles.key,
    })
    .from(adminUsers)
    .innerJoin(adminRoles, eq(adminUsers.roleId, adminRoles.id))
    .where(eq(adminRoles.key, "super_admin"))
    .limit(1);

  if (!user) {
    console.log("✘ No Super Admin account exists. Run the setup page first.");
    await pool.end();
    process.exit(1);
  }

  const { token } = await createSession(user.id, "127.0.0.1", "admin-api-check");

  const cookie = `${ADMIN_COOKIE_NAME}=${token}`;

  async function call(
    path: string,
    init: RequestInit & { json?: unknown; anonymous?: boolean } = {},
  ) {
    const { json, anonymous, ...rest } = init;
    const response = await fetch(`${BASE}${path}`, {
      ...rest,
      headers: {
        ...(json !== undefined ? { "content-type": "application/json" } : {}),
        ...(anonymous ? {} : { cookie }),
        ...(rest.headers ?? {}),
      },
      ...(json !== undefined ? { body: JSON.stringify(json) } : {}),
      redirect: "manual",
    });

    const contentType = response.headers.get("content-type") ?? "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : null;

    return { status: response.status, payload };
  }

  /* ---------------------------------------------------------- guards */

  const noSession = await call("/api/admin/leads", { anonymous: true });
  report(
    "Protected API rejects a request with no session",
    noSession.status === 401,
    `status ${noSession.status}`,
  );

  const badCookie = await fetch(`${BASE}/api/admin/leads`, {
    headers: { cookie: `${ADMIN_COOKIE_NAME}=not-a-real-token` },
  });
  report(
    "Protected API rejects a forged session cookie",
    badCookie.status === 401,
    `status ${badCookie.status}`,
  );

  /* ------------------------------------------------------------ reads */

  const reads: [string, string][] = [
    ["/api/admin/dashboard", "dashboard"],
    ["/api/admin/pages", "pages"],
    ["/api/admin/services", "services"],
    ["/api/admin/industries", "industries"],
    ["/api/admin/posts", "blog posts"],
    ["/api/admin/projects", "portfolio projects"],
    ["/api/admin/faqs", "FAQs"],
    ["/api/admin/testimonials", "testimonials"],
    ["/api/admin/media", "media library"],
    ["/api/admin/leads", "leads"],
    ["/api/admin/bookings", "bookings"],
    ["/api/admin/settings", "settings"],
    ["/api/admin/navigation", "navigation"],
    ["/api/admin/seo", "SEO metadata"],
    ["/api/admin/seo/redirects", "redirects"],
    ["/api/admin/users", "users"],
    ["/api/admin/roles", "roles"],
    ["/api/admin/activity", "activity log"],
    ["/api/admin/integrations", "integrations"],
    ["/api/admin/analytics", "reports"],
    ["/api/admin/backups", "backups"],
  ];

  for (const [path, label] of reads) {
    const result = await call(path);
    report(
      `GET ${path} (${label})`,
      result.status === 200 && result.payload?.ok === true,
      `status ${result.status}`,
    );
  }

  // The CSV export returns a file rather than JSON, so it is checked on its
  // own terms.
  const csvExport = await fetch(`${BASE}/api/admin/leads/export`, {
    headers: { cookie },
  });
  const csvBody = await csvExport.text();
  report(
    "GET /api/admin/leads/export returns a CSV file",
    csvExport.status === 200 &&
      (csvExport.headers.get("content-type") ?? "").includes("text/csv") &&
      csvBody.includes("Received"),
    `status ${csvExport.status}`,
  );

  /* ---------------------------------------------------------- writes */

  // A unique address each run, so a previous run cannot block this one.
  const testSlug = `/api-check-page-${Date.now()}`;

  const pageCreate = await call("/api/admin/pages", {
    method: "POST",
    json: { title: "API check page", slug: testSlug },
  });
  report(
    "POST /api/admin/pages creates a page",
    pageCreate.status === 200 && pageCreate.payload?.ok === true,
    `status ${pageCreate.status} ${pageCreate.payload?.message ?? ""}`,
  );

  const pageId = pageCreate.payload?.data?.page?.id ?? pageCreate.payload?.page?.id;

  if (pageId) {
    const pageDelete = await call(`/api/admin/pages/${pageId}`, {
      method: "DELETE",
    });
    report(
      "DELETE /api/admin/pages removes the test page",
      pageDelete.status === 200 && pageDelete.payload?.ok === true,
      `status ${pageDelete.status} ${pageDelete.payload?.message ?? ""}`,
    );
  } else {
    report("DELETE /api/admin/pages removes the test page", false, "page id missing");
  }

  const badRedirect = await call("/api/admin/seo/redirects", {
    method: "POST",
    json: { fromPath: "https://evil.example.com", toPath: "/about" },
  });
  report(
    "Redirect API refuses an external destination",
    badRedirect.status === 400 || badRedirect.status === 409,
    `status ${badRedirect.status}`,
  );

  const roleCreate = await call("/api/admin/roles", {
    method: "POST",
    json: { name: "API Check Role", permissions: [] },
  });
  const roleId = roleCreate.payload?.role?.id ?? roleCreate.payload?.data?.role?.id;

  if (roleId) {
    const rolePatch = await call("/api/admin/roles", {
      method: "PATCH",
      json: { id: roleId, permissions: ["dashboard.view", "leads.view"] },
    });
    const roleGet = await call("/api/admin/roles");
    const updated = (roleGet.payload?.roles ?? roleGet.payload?.data?.roles ?? []).find(
      (row: { id: number }) => row.id === roleId,
    );
    const permissions = updated?.permissions ?? [];

    report(
      "Role permissions can be set to a small set",
      rolePatch.status === 200 &&
        permissions.includes("leads.view") &&
        !permissions.includes("users.edit"),
      `permissions ${permissions.join(",")}`,
    );

    const roleEmpty = await call("/api/admin/roles", {
      method: "PATCH",
      json: { id: roleId, permissions: [] },
    });
    const roleGet2 = await call("/api/admin/roles");
    const updated2 = (roleGet2.payload?.roles ?? roleGet2.payload?.data?.roles ?? []).find(
      (row: { id: number }) => row.id === roleId,
    );
    report(
      "Role permissions can be emptied completely",
      roleEmpty.status === 200 && (updated2?.permissions ?? []).length === 0,
      `status ${roleEmpty.status} permissions ${(updated2?.permissions ?? []).length}`,
    );

    const roleDelete = await call(`/api/admin/roles?id=${roleId}`, {
      method: "DELETE",
    });
    report(
      "DELETE /api/admin/roles removes the test role",
      roleDelete.status === 200 && roleDelete.payload?.ok === true,
      `status ${roleDelete.status} ${roleDelete.payload?.message ?? ""}`,
    );
  } else {
    report("Role permissions can be set to a small set", false, "role id missing");
    report("Role permissions can be emptied completely", false, "role id missing");
    report("DELETE /api/admin/roles removes the test role", false, "role id missing");
  }

  const backupCreate = await call("/api/admin/backups", {
    method: "POST",
    json: { note: "API check" },
  });
  const backupId = backupCreate.payload?.backup?.id ?? backupCreate.payload?.data?.backup?.id;

  report(
    "POST /api/admin/backups creates a backup",
    backupCreate.status === 200 && Boolean(backupId),
    `status ${backupCreate.status}`,
  );

  if (backupId) {
    const restoreNoPhrase = await call(`/api/admin/backups/${backupId}/restore`, {
      method: "POST",
      json: { confirmation: "yes" },
    });
    report(
      "Restore refuses to run without the exact confirmation phrase",
      restoreNoPhrase.status === 400,
      `status ${restoreNoPhrase.status}`,
    );

    const backupDelete = await call(`/api/admin/backups?id=${backupId}`, {
      method: "DELETE",
    });
    report(
      "DELETE /api/admin/backups removes the test backup",
      backupDelete.status === 200 && backupDelete.payload?.ok === true,
      `status ${backupDelete.status}`,
    );
  } else {
    report("Restore refuses to run without the exact confirmation phrase", false, "backup id missing");
    report("DELETE /api/admin/backups removes the test backup", false, "backup id missing");
  }

  /* ------------------------------------------------------ public site */

  const publicHome = await fetch(`${BASE}/`);
  const homeHtml = await publicHome.text();
  report(
    "Public homepage still renders",
    publicHome.status === 200 && homeHtml.includes("Global Infosoft"),
    `status ${publicHome.status}`,
  );

  const publicSitemap = await fetch(`${BASE}/sitemap.xml`);
  report(
    "Public sitemap renders from the database",
    publicSitemap.status === 200,
    `status ${publicSitemap.status}`,
  );

  const adminLogin = await fetch(`${BASE}/admin/login`);
  report(
    "Admin login page renders",
    adminLogin.status === 200,
    `status ${adminLogin.status}`,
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
