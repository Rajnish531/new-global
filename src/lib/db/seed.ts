/**
 * Seed the CMS tables from the existing static site content.
 *
 * This runs once. It copies the current services, industries, portfolio
 * projects, blog posts, FAQs, navigation and site settings into the database
 * so the admin dashboard starts with the same content the site already has.
 * Nothing on the live site is removed — the public site falls back to the
 * static files if the database is empty.
 *
 * Run with: bun run seed
 */
import { eq } from "drizzle-orm";
import { db, pool } from "@/lib/db";
import {
  adminPermissions,
  adminRolePermissions,
  adminRoles,
  adminUsers,
  blogAuthors,
  blogCategories,
  blogPosts,
  cmsFaqs,
  cmsIndustries,
  cmsServices,
  cmsTestimonials,
  navigationMenus,
  pages,
  pageSections,
  portfolioProjects,
  siteSettings,
} from "@/lib/db/schema";
import { ALL_PERMISSION_KEYS, PERMISSIONS, ROLE_DEFINITIONS } from "@/lib/admin/permissions";
import { HOME_SECTIONS } from "@/lib/admin/home-sections";
import { hashPassword } from "@/lib/admin/password";
import { site, mainNav, footerNav } from "@/data/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { posts, categories } from "@/data/posts";
import { authors } from "@/data/post-authors";
import { faqs } from "@/data/company";
import { testimonials } from "@/data/testimonials";

async function seedPermissions() {
  for (const key of ALL_PERMISSION_KEYS) {
    const permission = PERMISSIONS[key];
    await db
      .insert(adminPermissions)
      .values({
        key,
        module: permission.module,
        label: permission.label,
        description: permission.description,
      })
      .onConflictDoUpdate({
        target: adminPermissions.key,
        set: {
          module: permission.module,
          label: permission.label,
          description: permission.description,
        },
      });
  }
  console.log(`✔ ${ALL_PERMISSION_KEYS.length} permissions`);
}

async function seedRoles() {
  for (const definition of ROLE_DEFINITIONS) {
    const [row] = await db
      .insert(adminRoles)
      .values({
        key: definition.key,
        name: definition.name,
        description: definition.description,
        isSystem: definition.isSystem,
        canManageSecurity: definition.canManageSecurity,
      })
      .onConflictDoUpdate({
        target: adminRoles.key,
        set: {
          name: definition.name,
          description: definition.description,
          isSystem: definition.isSystem,
          canManageSecurity: definition.canManageSecurity,
        },
      })
      .returning();

    const permissionRows = await db
      .select({ id: adminPermissions.id, key: adminPermissions.key })
      .from(adminPermissions);

    // A role the owner has already tuned keeps its permissions. A role with
    // no permissions yet is given the set from its definition, so a fresh
    // install is correct without a second seed run.
    const currentPermissions = await db
      .select({ permissionId: adminRolePermissions.permissionId })
      .from(adminRolePermissions)
      .where(eq(adminRolePermissions.roleId, row.id));

    if (!currentPermissions.length) {
      for (const permission of permissionRows) {
        if (!definition.permissions.includes(permission.key as never)) continue;
        await db
          .insert(adminRolePermissions)
          .values({ roleId: row.id, permissionId: permission.id })
          .onConflictDoNothing();
      }
    }

    console.log(`✔ role ${definition.name}`);
  }
}

async function seedSuperAdmin() {
  const existing = await db.select().from(adminUsers).limit(1);
  if (existing.length) {
    console.log("✔ admin user already exists — skipping creation");
    return;
  }

  const email = process.env.ADMIN_EMAIL ?? "owner@globalinfosofts.com";
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.log(
      "⚠ No ADMIN_PASSWORD set, so no admin account was created. Run the setup link in /admin/setup to create the first Super Admin.",
    );
    return;
  }

  const [role] = await db
    .select()
    .from(adminRoles)
    .where(eq(adminRoles.key, "super_admin"))
    .limit(1);

  await db.insert(adminUsers).values({
    email,
    name: "Super Admin",
    passwordHash: await hashPassword(password),
    roleId: role.id,
    status: "active",
    emailVerified: true,
  });
  console.log(`✔ Super Admin created for ${email}`);
}

async function seedSiteSettings() {
  const general: [string, unknown, string, string][] = [
    ["name", site.name, "Site name", "text"],
    ["legalName", site.legalName, "Legal name", "text"],
    ["tagline", site.tagline, "Tagline", "text"],
    ["description", site.description, "Site description", "textarea"],
    ["email", site.email, "Contact email", "email"],
    ["salesEmail", site.salesEmail, "Sales email", "email"],
    ["phone", site.phone, "Phone", "text"],
    ["whatsapp", site.whatsapp, "WhatsApp number", "text"],
    ["location", site.location, "Address", "textarea"],
    ["region", site.region, "Region", "text"],
    ["streetAddress", site.streetAddress, "Street address", "text"],
    ["city", site.city, "City", "text"],
    ["state", site.state, "State or region", "text"],
    ["postalCode", site.postalCode, "Postal code", "text"],
    ["country", site.country, "Country", "text"],
    ["countryCode", site.countryCode, "Country code", "text"],
    ["coverage", site.coverage, "Service coverage", "textarea"],
    ["hours", site.hours, "Opening hours", "text"],
    ["logo", site.logo, "Logo path", "text"],
  ];

  for (const [key, value, label, type] of general) {
    // Only insert a setting that is missing. A value the owner has already
    // changed in the dashboard is never overwritten by a later seed run.
    const existing = await db
      .select({ key: siteSettings.key })
      .from(siteSettings)
      .where(eq(siteSettings.key, key))
      .limit(1);

    if (existing.length) {
      await db
        .update(siteSettings)
        .set({ label, type, group: "general" })
        .where(eq(siteSettings.key, key));
      continue;
    }

    await db.insert(siteSettings).values({ key, value, group: "general", label, type });
  }
  console.log(`✔ ${general.length} site settings`);
}

async function seedNavigation() {
  // Navigation the owner has edited in the dashboard is never replaced. The
  // static menu is only used to fill an empty table.
  const existing = await db.select({ id: navigationMenus.id }).from(navigationMenus).limit(1);
  if (existing.length) {
    console.log("✔ navigation already present — keeping the current menu");
    return;
  }

  let order = 0;
  for (const item of mainNav) {
    const [parent] = await db
      .insert(navigationMenus)
      .values({
        location: "header",
        label: item.label,
        href: item.href,
        displayOrder: order++,
      })
      .returning();
    let childOrder = 0;
    for (const child of item.children ?? []) {
      await db.insert(navigationMenus).values({
        location: "header",
        label: child.label,
        href: child.href,
        description: child.description ?? null,
        parentId: parent.id,
        displayOrder: childOrder++,
      });
    }
  }

  for (const group of footerNav) {
    let groupOrder = 0;
    for (const link of group.links) {
      await db.insert(navigationMenus).values({
        location: "footer",
        groupTitle: group.title,
        label: link.label,
        href: link.href,
        displayOrder: groupOrder++,
      });
    }
  }

  console.log("✔ navigation");
}

async function seedServices() {
  for (const [index, item] of services.entries()) {
    const {
      slug,
      name,
      navLabel,
      short,
      tagline,
      heroTitle,
      heroIntro,
      image,
      imageAlt,
      accent,
      ...rest
    } = item;
    await db
      .insert(cmsServices)
      .values({
        slug,
        name,
        navLabel,
        short,
        tagline,
        heroTitle,
        heroIntro,
        image,
        imageAlt,
        accent,
        content: rest,
        status: "published",
        displayOrder: index,
        publishedAt: new Date(),
      })
      .onConflictDoNothing({ target: cmsServices.slug });
  }
  console.log(`✔ ${services.length} services`);
}

async function seedIndustries() {
  for (const [index, item] of industries.entries()) {
    const { slug, name, image, imageAlt, accent, ...rest } = item;
    await db
      .insert(cmsIndustries)
      .values({
        slug,
        name,
        image,
        imageAlt,
        accent,
        content: rest,
        status: "published",
        displayOrder: index,
        publishedAt: new Date(),
      })
      .onConflictDoNothing({ target: cmsIndustries.slug });
  }
  console.log(`✔ ${industries.length} industries`);
}

async function seedProjects() {
  for (const [index, item] of projects.entries()) {
    const {
      slug,
      name,
      kind,
      kindLabel,
      kindNote,
      sector,
      accent,
      summary,
      image,
      imageAlt,
      challenge,
      solution,
      outcome,
      outcomeNote,
      ...rest
    } = item;
    await db
      .insert(portfolioProjects)
      .values({
        slug,
        name,
        kind,
        kindLabel,
        kindNote,
        sector,
        accent,
        summary,
        image,
        imageAlt,
        challenge,
        solution,
        outcome: outcome ?? null,
        outcomeNote: outcomeNote ?? null,
        content: rest,
        status: "published",
        displayOrder: index,
        publishedAt: new Date(),
      })
      .onConflictDoNothing({ target: portfolioProjects.slug });
  }
  console.log(`✔ ${projects.length} portfolio projects`);
}

async function seedBlog() {
  for (const [index, category] of categories.entries()) {
    await db
      .insert(blogCategories)
      .values({
        slug: category.slug,
        name: category.name,
        description: category.description,
        displayOrder: index,
      })
      .onConflictDoNothing({ target: blogCategories.slug });
  }

  for (const [slug, author] of Object.entries(authors)) {
    await db
      .insert(blogAuthors)
      .values({ slug, name: author.name, role: author.role, bio: author.bio })
      .onConflictDoNothing({ target: blogAuthors.slug });
  }

  for (const [index, item] of posts.entries()) {
    const {
      slug,
      title,
      excerpt,
      category,
      tags,
      date,
      publishedAt,
      updatedAt,
      readingTime,
      image,
      imageAlt,
      featured,
      author,
      body,
      references,
    } = item;

    const authorSlug =
      Object.entries(authors).find(([, value]) => value.name === author.name)?.[0] ??
      "engineering";

    await db
      .insert(blogPosts)
      .values({
        slug,
        title,
        excerpt,
        categorySlug: category,
        authorSlug,
        tags,
        image,
        imageAlt,
        featured,
        readingTime,
        body,
        references: references ?? [],
        content: { author, date, updatedAt },
        status: "published",
        publishedAt: new Date(publishedAt),
        updatedAt: updatedAt ? new Date(updatedAt) : new Date(publishedAt),
      })
      .onConflictDoNothing({ target: blogPosts.slug });
  }
  console.log(`✔ ${posts.length} blog posts`);
}

async function seedFaqs() {
  // FAQs the owner has edited or added in the dashboard are kept. The static
  // questions are only used to fill an empty table.
  const existing = await db.select({ id: cmsFaqs.id }).from(cmsFaqs).limit(1);
  if (existing.length) {
    console.log("✔ FAQs already present — keeping the current library");
    return;
  }

  for (const [index, item] of faqs.entries()) {
    await db.insert(cmsFaqs).values({
      question: item.question,
      answer: item.answer,
      category: "company",
      pageSlug: "/about",
      displayOrder: index,
      status: "published",
    });
  }
  console.log(`✔ ${faqs.length} FAQs`);
}

async function seedTestimonials() {
  // Testimonials the owner has approved or edited are kept exactly as they
  // are. The static list only fills an empty table.
  const existing = await db
    .select({ id: cmsTestimonials.id })
    .from(cmsTestimonials)
    .limit(1);
  if (existing.length) {
    console.log("✔ testimonials already present — keeping the current list");
    return;
  }

  for (const [index, item] of testimonials.entries()) {
    await db.insert(cmsTestimonials).values({
      quote: item.quote,
      name: item.name,
      role: item.role,
      company: item.company,
      country: item.country ?? null,
      service: item.service,
      approved: item.approved,
      status: item.approved ? "published" : "draft",
      displayOrder: index,
    });
  }
  console.log(`✔ ${testimonials.length} testimonials`);
}

async function seedPages() {
  const definitions: {
    slug: string;
    title: string;
    pageType: string;
    isSystem: boolean;
  }[] = [
    { slug: "/", title: "Home", pageType: "home", isSystem: true },
    { slug: "/about", title: "About Us", pageType: "about", isSystem: true },
    { slug: "/services", title: "Services", pageType: "services", isSystem: true },
    { slug: "/industries", title: "Industries", pageType: "industries", isSystem: true },
    { slug: "/portfolio", title: "Portfolio", pageType: "portfolio", isSystem: true },
    { slug: "/technologies", title: "Technologies", pageType: "technologies", isSystem: true },
    { slug: "/blog", title: "Blog", pageType: "blog", isSystem: true },
    { slug: "/faq", title: "FAQ", pageType: "faq", isSystem: true },
    { slug: "/contact", title: "Contact", pageType: "contact", isSystem: true },
    { slug: "/privacy-policy", title: "Privacy Policy", pageType: "legal", isSystem: true },
    { slug: "/terms-and-conditions", title: "Terms & Conditions", pageType: "legal", isSystem: true },
  ];

  for (const definition of definitions) {
    const existing = await db
      .select()
      .from(pages)
      .where(eq(pages.slug, definition.slug))
      .limit(1);

    if (!existing.length) {
      await db.insert(pages).values({
        slug: definition.slug,
        title: definition.title,
        pageType: definition.pageType,
        status: "published",
        isSystem: definition.isSystem,
        publishedAt: new Date(),
      });
    }
  }

  const home = await db.select().from(pages).where(eq(pages.slug, "/")).limit(1);
  if (home[0]) {
    const existingSections = await db
      .select()
      .from(pageSections)
      .where(eq(pageSections.pageId, home[0].id));

    // The homepage is built from the shared block list so it matches the
    // hand-designed layout exactly. Once the owner has arranged the page
    // through the dashboard their order is kept, so we only replace the
    // original placeholder row.
    const needsRebuild =
      !existingSections.length ||
      existingSections.some((section) => section.blockType === "hero");

    if (needsRebuild) {
      await db.delete(pageSections).where(eq(pageSections.pageId, home[0].id));
      await db.insert(pageSections).values(
        HOME_SECTIONS.map((section, index) => ({
          pageId: home[0]!.id,
          blockType: section.blockType,
          title: section.title,
          subtitle: section.subtitle,
          content: section.content,
          settings: section.settings,
          sortOrder: index,
        })),
      );
    }
  }

  console.log(`✔ ${definitions.length} pages`);
}

async function main() {
  await seedPermissions();
  await seedRoles();
  await seedSuperAdmin();
  await seedSiteSettings();
  await seedNavigation();
  await seedServices();
  await seedIndustries();
  await seedProjects();
  await seedBlog();
  await seedFaqs();
  await seedTestimonials();
  await seedPages();
  console.log("\nSeed complete.");
  await pool.end();
}

main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
