/**
 * Checks the content collections end to end.
 *
 * Each collection is written through the admin API and then read back from
 * the public website, so the dashboard and the site are confirmed to be
 * working from the same records.
 *
 * Everything it creates is removed again before it finishes.
 *
 * Run with: bun run scripts/check-cms-content.ts
 */
import { eq } from "drizzle-orm";
import { db, pool } from "@/lib/db";
import {
  adminUsers,
  cmsFaqs,
  cmsIndustries,
  cmsServices,
  navigationMenus,
  seoMetadata,
  siteSettings,
  blogPosts,
  portfolioProjects,
} from "@/lib/db/schema";
import { createSession, ADMIN_COOKIE_NAME } from "@/lib/admin/session";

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

async function main() {
  const [superUser] = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.status, "active"))
    .limit(1);

  if (!superUser) {
    console.log("✘ No active admin account exists.");
    await pool.end();
    process.exit(1);
  }

  const { token } = await createSession(superUser.id, "127.0.0.1", "cms-content-check");
  const cookie = `${ADMIN_COOKIE_NAME}=${token}`;

  async function call(
    path: string,
    init: RequestInit & { json?: unknown } = {},
  ) {
    const { json, ...rest } = init;
    const response = await fetch(`${BASE}${path}`, {
      ...rest,
      headers: {
        ...(json !== undefined ? { "content-type": "application/json" } : {}),
        cookie,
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

  async function publicHtml(path: string) {
    const response = await fetch(`${BASE}${path}`, { redirect: "manual" });
    return { status: response.status, html: await response.text() };
  }

  /* ------------------------------------------------------------ services */

  const serviceSlug = `check-service-${stamp}`;

  const serviceCreated = await call("/api/admin/services", {
    method: "POST",
    json: {
      name: `Check Service ${stamp}`,
      slug: serviceSlug,
      short: "A service created by the check.",
      tagline: "Check tagline",
      status: "published",
    },
  });
  const serviceId = serviceCreated.payload?.service?.id;

  report(
    "A service can be created",
    serviceCreated.status === 200 && Boolean(serviceId),
    `status ${serviceCreated.status} ${serviceCreated.payload?.message ?? ""}`,
  );

  const duplicateService = await call("/api/admin/services", {
    method: "POST",
    json: { name: "Duplicate", slug: serviceSlug },
  });
  report(
    "A service cannot use an address that is already taken",
    duplicateService.status === 409,
    `status ${duplicateService.status}`,
  );

  if (serviceId) {
    const serviceUpdated = await call(`/api/admin/services/${serviceId}`, {
      method: "PATCH",
      json: { name: `Check Service Renamed ${stamp}`, status: "published" },
    });
    report(
      "A service can be edited",
      serviceUpdated.status === 200 &&
        serviceUpdated.payload?.service?.name === `Check Service Renamed ${stamp}`,
      `status ${serviceUpdated.status}`,
    );

    const servicePage = await publicHtml(`/services/${serviceSlug}`);
    report(
      "The new service appears on the public website",
      servicePage.status === 200 &&
        servicePage.html.includes(`Check Service Renamed ${stamp}`),
      `status ${servicePage.status}`,
    );

    const serviceHidden = await call(`/api/admin/services/${serviceId}`, {
      method: "PATCH",
      json: { status: "draft" },
    });
    const hiddenPage = await publicHtml(`/services/${serviceSlug}`);

    report(
      "A service that is taken off the site is no longer published",
      serviceHidden.status === 200 &&
        serviceHidden.payload?.service?.status === "draft" &&
        hiddenPage.status !== 200,
      `status ${serviceHidden.status} page ${hiddenPage.status}`,
    );

    const serviceDeleted = await call(`/api/admin/services/${serviceId}`, {
      method: "DELETE",
    });
    report(
      "A service can be removed",
      serviceDeleted.status === 200 && serviceDeleted.payload?.ok === true,
      `status ${serviceDeleted.status} ${serviceDeleted.payload?.message ?? ""}`,
    );
  }

  /* ---------------------------------------------------------- industries */

  const industrySlug = `check-industry-${stamp}`;

  const industryCreated = await call("/api/admin/industries", {
    method: "POST",
    json: {
      name: `Check Industry ${stamp}`,
      slug: industrySlug,
      summary: "An industry created by the check.",
      status: "published",
    },
  });
  const industryId = industryCreated.payload?.industry?.id;

  report(
    "An industry page can be created",
    industryCreated.status === 200 && Boolean(industryId),
    `status ${industryCreated.status} ${industryCreated.payload?.message ?? ""}`,
  );

  if (industryId) {
    const industryPage = await publicHtml(`/industries/${industrySlug}`);
    report(
      "The new industry appears on the public website",
      industryPage.status === 200 &&
        industryPage.html.includes(`Check Industry ${stamp}`),
      `status ${industryPage.status}`,
    );

    const industryDeleted = await call(`/api/admin/industries/${industryId}`, {
      method: "DELETE",
    });
    report(
      "An industry page can be removed",
      industryDeleted.status === 200 && industryDeleted.payload?.ok === true,
      `status ${industryDeleted.status} ${industryDeleted.payload?.message ?? ""}`,
    );
  }

  /* --------------------------------------------------------------- blog */

  const postSlug = `check-article-${stamp}`;

  const postCreated = await call("/api/admin/posts", {
    method: "POST",
    json: {
      title: `Check Article ${stamp}`,
      slug: postSlug,
      excerpt: "An article created by the check.",
      body: [
        {
          heading: "A first heading",
          paragraphs: ["A first paragraph written by the check."],
        },
      ],
      status: "published",
    },
  });
  const postId = postCreated.payload?.post?.id;

  report(
    "A blog article can be created",
    postCreated.status === 200 && Boolean(postId),
    `status ${postCreated.status} ${postCreated.payload?.message ?? ""}`,
  );

  if (postId) {
    const postPage = await publicHtml(`/blog/${postSlug}`);
    report(
      "The new article appears on the public website",
      postPage.status === 200 && postPage.html.includes(`Check Article ${stamp}`),
      `status ${postPage.status}`,
    );

    const postUpdated = await call(`/api/admin/posts/${postId}`, {
      method: "PATCH",
      json: { title: `Check Article Renamed ${stamp}` },
    });
    const renamedPage = await publicHtml(`/blog/${postSlug}`);
    report(
      "A blog article can be edited and the change reaches the site",
      postUpdated.status === 200 &&
        renamedPage.status === 200 &&
        renamedPage.html.includes(`Check Article Renamed ${stamp}`),
      `status ${postUpdated.status}`,
    );

    const postDeleted = await call(`/api/admin/posts/${postId}`, {
      method: "DELETE",
    });
    report(
      "A blog article can be removed",
      postDeleted.status === 200 && postDeleted.payload?.ok === true,
      `status ${postDeleted.status} ${postDeleted.payload?.message ?? ""}`,
    );
  }

  /* ---------------------------------------------------------- portfolio */

  const projectSlug = `check-project-${stamp}`;

  const projectCreated = await call("/api/admin/projects", {
    method: "POST",
    json: {
      name: `Check Project ${stamp}`,
      slug: projectSlug,
      summary: "A project created by the check.",
      status: "published",
    },
  });
  const projectId = projectCreated.payload?.project?.id;

  report(
    "A portfolio project can be created",
    projectCreated.status === 200 && Boolean(projectId),
    `status ${projectCreated.status} ${projectCreated.payload?.message ?? ""}`,
  );

  if (projectId) {
    const projectPage = await publicHtml(`/portfolio/${projectSlug}`);
    report(
      "The new project appears on the public website",
      projectPage.status === 200 &&
        projectPage.html.includes(`Check Project ${stamp}`),
      `status ${projectPage.status}`,
    );

    const projectDeleted = await call(`/api/admin/projects/${projectId}`, {
      method: "DELETE",
    });
    report(
      "A portfolio project can be removed",
      projectDeleted.status === 200 && projectDeleted.payload?.ok === true,
      `status ${projectDeleted.status} ${projectDeleted.payload?.message ?? ""}`,
    );
  }

  /* --------------------------------------------------------------- FAQs */

  const question = `Check question ${stamp}?`;

  const faqCreated = await call("/api/admin/faqs", {
    method: "POST",
    json: {
      question,
      answer: "The answer written by the check.",
      category: "general",
      pageSlug: "/",
      status: "published",
    },
  });
  const faqId = faqCreated.payload?.faq?.id;

  report(
    "A question can be added",
    faqCreated.status === 200 && Boolean(faqId),
    `status ${faqCreated.status} ${faqCreated.payload?.message ?? ""}`,
  );

  if (faqId) {
    const homeWithFaq = await publicHtml("/");
    report(
      "The new question appears on the public website",
      homeWithFaq.status === 200 && homeWithFaq.html.includes(question),
      `status ${homeWithFaq.status}`,
    );

    const faqUpdated = await call(`/api/admin/faqs/${faqId}`, {
      method: "PATCH",
      json: { answer: "A different answer written by the check." },
    });
    report(
      "A question can be edited",
      faqUpdated.status === 200 &&
        faqUpdated.payload?.faq?.answer ===
          "A different answer written by the check.",
      `status ${faqUpdated.status}`,
    );

    const faqDeleted = await call(`/api/admin/faqs/${faqId}`, {
      method: "DELETE",
    });
    report(
      "A question can be removed",
      faqDeleted.status === 200 && faqDeleted.payload?.ok === true,
      `status ${faqDeleted.status}`,
    );
  }

  /* --------------------------------------------------------- navigation */

  const navLabel = `Check Link ${stamp}`;

  const navCreated = await call("/api/admin/navigation", {
    method: "POST",
    json: {
      location: "header",
      label: navLabel,
      href: "/check-link",
      isVisible: true,
    },
  });
  const navId = navCreated.payload?.item?.id;

  report(
    "A navigation link can be added",
    navCreated.status === 200 && Boolean(navId),
    `status ${navCreated.status} ${navCreated.payload?.message ?? ""}`,
  );

  const badNav = await call("/api/admin/navigation", {
    method: "POST",
    json: { label: "Bad link", href: "javascript:alert(1)" },
  });
  report(
    "A navigation link with an unsafe address is refused",
    badNav.status === 400,
    `status ${badNav.status}`,
  );

  if (navId) {
    const homeWithNav = await publicHtml("/");
    report(
      "The new link appears in the public header",
      homeWithNav.status === 200 && homeWithNav.html.includes(navLabel),
      `status ${homeWithNav.status}`,
    );

    const navHidden = await call(`/api/admin/navigation/${navId}`, {
      method: "PATCH",
      json: { isVisible: false },
    });
    const homeWithoutNav = await publicHtml("/");
    report(
      "A hidden link is taken off the public header",
      navHidden.status === 200 && !homeWithoutNav.html.includes(navLabel),
      `status ${navHidden.status}`,
    );

    const navDeleted = await call(`/api/admin/navigation/${navId}`, {
      method: "DELETE",
    });
    report(
      "A navigation link can be removed",
      navDeleted.status === 200 && navDeleted.payload?.ok === true,
      `status ${navDeleted.status} ${navDeleted.payload?.message ?? ""}`,
    );
  }

  /* ----------------------------------------------------------- settings */

  const settingsBefore = await call("/api/admin/settings");
  const groups = settingsBefore.payload?.groups ?? {};
  const generalGroup: { key: string; value: unknown }[] = groups.general ?? [];
  const original = generalGroup.find((row) => row.key === "name");

  const settingsSaved = await call("/api/admin/settings", {
    method: "PUT",
    json: {
      group: "general",
      values: { name: `Check Company ${stamp}` },
    },
  });
  report(
    "A site setting can be saved",
    settingsSaved.status === 200 && settingsSaved.payload?.ok === true,
    `status ${settingsSaved.status} ${settingsSaved.payload?.message ?? ""}`,
  );

  const settingsAfter = await call("/api/admin/settings");
  const savedValue = (settingsAfter.payload?.groups?.general ?? []).find(
    (row: { key: string }) => row.key === "name",
  )?.value;

  report(
    "The saved setting is read back",
    savedValue === `Check Company ${stamp}`,
    `value ${String(savedValue)}`,
  );

  const homeWithSetting = await publicHtml("/");
  report(
    "The saved setting reaches the public website",
    homeWithSetting.status === 200 &&
      homeWithSetting.html.includes(`Check Company ${stamp}`),
    `status ${homeWithSetting.status}`,
  );

  // Put the owner's own value back.
  if (original) {
    await call("/api/admin/settings", {
      method: "PUT",
      json: {
        group: "general",
        values: { name: original.value },
      },
    });
    const restored = await call("/api/admin/settings");
    const restoredValue = (restored.payload?.groups?.general ?? []).find(
      (row: { key: string }) => row.key === "name",
    )?.value;
    report(
      "The owner's own setting is put back after the check",
      JSON.stringify(restoredValue) === JSON.stringify(original.value),
      `value ${String(restoredValue)}`,
    );
  } else {
    await db.delete(siteSettings).where(eq(siteSettings.key, "name"));
  }

  /* ---------------------------------------------------------------- SEO */

  const seoCreated = await call("/api/admin/seo", {
    method: "POST",
    json: {
      entityType: "page",
      slug: "/",
      seoTitle: `Check SEO Title ${stamp}`,
      metaDescription: "A description written by the check.",
      focusKeyword: "check keyword",
    },
  });
  const seoId = seoCreated.payload?.metadata?.id;

  report(
    "SEO metadata can be saved",
    seoCreated.status === 200 && Boolean(seoId),
    `status ${seoCreated.status} ${seoCreated.payload?.message ?? ""}`,
  );

  if (seoId) {
    const homeWithSeo = await publicHtml("/");
    report(
      "The saved SEO title is used on the public website",
      homeWithSeo.status === 200 &&
        homeWithSeo.html.includes(`Check SEO Title ${stamp}`),
      `status ${homeWithSeo.status}`,
    );

    const seoDeleted = await call(`/api/admin/seo?id=${seoId}`, {
      method: "DELETE",
    });
    report(
      "SEO metadata can be removed",
      seoDeleted.status === 200 && seoDeleted.payload?.ok === true,
      `status ${seoDeleted.status}`,
    );
  }

  /* ------------------------------------------------------------ cleanup */

  await db.delete(cmsServices).where(eq(cmsServices.slug, serviceSlug));
  await db.delete(cmsIndustries).where(eq(cmsIndustries.slug, industrySlug));
  await db.delete(blogPosts).where(eq(blogPosts.slug, postSlug));
  await db.delete(portfolioProjects).where(eq(portfolioProjects.slug, projectSlug));
  await db.delete(cmsFaqs).where(eq(cmsFaqs.question, question));
  await db.delete(navigationMenus).where(eq(navigationMenus.label, navLabel));
  await db
    .delete(seoMetadata)
    .where(eq(seoMetadata.seoTitle, `Check SEO Title ${stamp}`));

  console.log(`\n${passed} passed, ${failed} failed`);

  if (failures.length) {
    console.log(`\nFailed checks:\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  }

  await pool.end();
  process.exit(failed ? 1 : 0);
}

/** Remove a setting that the check invented and the owner never had. */
main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
