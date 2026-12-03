import { and, asc, desc, eq, or } from "drizzle-orm";
import { db } from "@/lib/db";
import {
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
  seoMetadata,
  siteSettings,
} from "@/lib/db/schema";
import {
  site as staticSite,
  mainNav as staticMainNav,
  footerNav as staticFooterNav,
  type NavItem,
} from "@/data/site";
import { services as staticServices, type Service } from "@/data/services";
import { industries as staticIndustries, type Industry } from "@/data/industries";
import { projects as staticProjects, type Project } from "@/data/projects";
import { posts as staticPosts, type Post } from "@/data/posts";
import { faqs as staticCompanyFaqs } from "@/data/company";
import { approvedTestimonials } from "@/data/testimonials";
import {
  normaliseAuthor,
  normaliseIndustry,
  normalisePost,
  normaliseProject,
  normaliseService,
  type PostShape,
} from "@/lib/content-defaults";

/**
 * The content repository.
 *
 * Every public page reads through this module. It prefers database content and
 * falls back to the original static files whenever the database has no
 * matching record. The site therefore keeps working if the database is empty
 * or unreachable, and the owner can take over any part of it through the
 * admin dashboard.
 */

export type ServiceRecord = Service;
export type IndustryRecord = Industry;
export type ProjectRecord = Project;
export type PostRecord = PostShape;
export type FaqRecord = { question: string; answer: string };
export type TestimonialRecord = (typeof approvedTestimonials)[number];

async function safeQuery<T>(
  label: string,
  run: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await run();
  } catch (error) {
    console.error(`[content] ${label} — using static fallback`, error);
    return fallback;
  }
}

/* ------------------------------------------------------------------ *
 * Global settings
 * ------------------------------------------------------------------ */

export type SiteSettingsShape = typeof staticSite & {
  social?: { label: string; href: string }[];
};

export async function getSiteSettings(): Promise<SiteSettingsShape> {
  const rows = await safeQuery(
    "site settings",
    async () =>
      await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.group, "general")),
    [] as (typeof siteSettings.$inferSelect)[],
  );

  if (!rows.length) return staticSite;

  const merged: Record<string, unknown> = { ...staticSite };
  for (const row of rows) {
    merged[row.key] = row.value;
  }
  return merged as SiteSettingsShape;
}

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */

export type NavItemShape = NavItem;

export async function getMainNav(): Promise<NavItemShape[]> {
  const rows = await safeQuery(
    "header navigation",
    async () =>
      await db
        .select()
        .from(navigationMenus)
        .where(
          and(
            eq(navigationMenus.location, "header"),
            eq(navigationMenus.isVisible, true),
          ),
        )
        .orderBy(asc(navigationMenus.displayOrder)),
    [] as (typeof navigationMenus.$inferSelect)[],
  );

  if (!rows.length) return staticMainNav;

  return rows
    .filter((row) => !row.parentId)
    .map((row) => {
      const children = rows
        .filter((child) => child.parentId === row.id)
        .map((child) => ({
          label: child.label,
          href: child.href,
          description: child.description ?? undefined,
        }));
      const base: NavItemShape = {
        label: row.label,
        href: row.href,
      };
      if (children.length) base.children = children;
      return base;
    });
}

export type FooterGroupShape = {
  title: string;
  links: { label: string; href: string }[];
};

export async function getFooterNav(): Promise<FooterGroupShape[]> {
  const rows = await safeQuery(
    "footer navigation",
    async () =>
      await db
        .select()
        .from(navigationMenus)
        .where(
          and(
            eq(navigationMenus.location, "footer"),
            eq(navigationMenus.isVisible, true),
          ),
        )
        .orderBy(
          asc(navigationMenus.groupTitle),
          asc(navigationMenus.displayOrder),
        ),
    [] as (typeof navigationMenus.$inferSelect)[],
  );

  if (!rows.length) return staticFooterNav;

  const groups = new Map<string, { label: string; href: string }[]>();
  for (const row of rows) {
    const title = row.groupTitle ?? "Links";
    const list = groups.get(title) ?? [];
    list.push({ label: row.label, href: row.href });
    groups.set(title, list);
  }

  return Array.from(groups.entries()).map(([title, links]) => ({
    title,
    links,
  }));
}

/* ------------------------------------------------------------------ *
 * Services
 * ------------------------------------------------------------------ */

/**
 * The picture shown when the owner has not chosen one. Keeping a single
 * neutral image means a record created in the dashboard never renders a
 * broken picture.
 */
export const DEFAULT_IMAGE = "/brand/global-infosoft-logo.jpg";

function hydrateService(row: typeof cmsServices.$inferSelect): ServiceRecord {
  const stored = (row.content ?? {}) as Record<string, unknown>;

  return normaliseService({
    ...stored,
    slug: row.slug,
    name: row.name,
    navLabel: row.navLabel ?? row.name,
    short: row.short ?? "",
    tagline: row.tagline ?? "",
    heroTitle: row.heroTitle ?? row.name,
    heroIntro: row.heroIntro ?? "",
    image: row.image ?? DEFAULT_IMAGE,
    imageAlt: row.imageAlt ?? row.name,
    accent: row.accent ?? "blue",
  });
}

export async function getServices(): Promise<ServiceRecord[]> {
  const rows = await safeQuery(
    "services",
    async () =>
      await db
        .select()
        .from(cmsServices)
        .where(eq(cmsServices.status, "published"))
        .orderBy(asc(cmsServices.displayOrder)),
    [] as (typeof cmsServices.$inferSelect)[],
  );

  if (!rows.length) return staticServices;

  return rows.map(hydrateService);
}

export async function getService(slug: string): Promise<ServiceRecord | null> {
  const rows = await safeQuery(
    `service ${slug}`,
    async () =>
      await db
        .select()
        .from(cmsServices)
        .where(
          and(
            eq(cmsServices.slug, slug),
            eq(cmsServices.status, "published"),
          ),
        )
        .limit(1),
    [] as (typeof cmsServices.$inferSelect)[],
  );

  const row = rows[0];
  if (!row) return staticServices.find((item) => item.slug === slug) ?? null;

  return hydrateService(row);
}

/* ------------------------------------------------------------------ *
 * Industries
 * ------------------------------------------------------------------ */

function hydrateIndustry(row: typeof cmsIndustries.$inferSelect): IndustryRecord {
  const stored = (row.content ?? {}) as Record<string, unknown>;
  const pick = (...values: unknown[]) => {
    for (const value of values) {
      if (typeof value === "string" && value.trim()) return value;
    }
    return "";
  };

  return normaliseIndustry({
    ...stored,
    slug: row.slug,
    name: row.name,
    navLabel: pick(stored.navLabel, row.name),
    short: pick(stored.short, row.summary),
    headline: pick(stored.headline, row.heroTitle, row.name),
    intro: pick(stored.intro, row.heroIntro, row.summary),
    image: row.image ?? DEFAULT_IMAGE,
    imageAlt: row.imageAlt ?? row.name,
    accent: row.accent ?? "blue",
  });
}

export async function getIndustries(): Promise<IndustryRecord[]> {
  const rows = await safeQuery(
    "industries",
    async () =>
      await db
        .select()
        .from(cmsIndustries)
        .where(eq(cmsIndustries.status, "published"))
        .orderBy(asc(cmsIndustries.displayOrder)),
    [] as (typeof cmsIndustries.$inferSelect)[],
  );

  if (!rows.length) return staticIndustries;

  return rows.map(hydrateIndustry);
}

export async function getIndustry(
  slug: string,
): Promise<IndustryRecord | null> {
  const rows = await safeQuery(
    `industry ${slug}`,
    async () =>
      await db
        .select()
        .from(cmsIndustries)
        .where(
          and(
            eq(cmsIndustries.slug, slug),
            eq(cmsIndustries.status, "published"),
          ),
        )
        .limit(1),
    [] as (typeof cmsIndustries.$inferSelect)[],
  );

  const row = rows[0];
  if (!row) return staticIndustries.find((item) => item.slug === slug) ?? null;

  return hydrateIndustry(row);
}

/* ------------------------------------------------------------------ *
 * Portfolio
 * ------------------------------------------------------------------ */

function hydrateProject(row: typeof portfolioProjects.$inferSelect): ProjectRecord {
  const stored = (row.content ?? {}) as Record<string, unknown>;

  return normaliseProject({
    ...stored,
    slug: row.slug,
    name: row.name,
    kind: row.kind,
    kindLabel: row.kindLabel ?? "",
    kindNote: row.kindNote ?? "",
    sector: row.sector ?? "",
    accent: row.accent ?? "blue",
    summary: row.summary ?? "",
    image: row.image ?? DEFAULT_IMAGE,
    imageAlt: row.imageAlt ?? row.name,
    challenge: row.challenge ?? "",
    solution: row.solution ?? "",
    outcome: row.outcome ?? "",
    outcomeNote: row.outcomeNote ?? "",
  });
}

export async function getProjects(): Promise<ProjectRecord[]> {
  const rows = await safeQuery(
    "portfolio projects",
    async () =>
      await db
        .select()
        .from(portfolioProjects)
        .where(eq(portfolioProjects.status, "published"))
        .orderBy(asc(portfolioProjects.displayOrder)),
    [] as (typeof portfolioProjects.$inferSelect)[],
  );

  if (!rows.length) return staticProjects;

  return rows.map(hydrateProject);
}

export async function getProject(slug: string): Promise<ProjectRecord | null> {
  const rows = await safeQuery(
    `portfolio project ${slug}`,
    async () =>
      await db
        .select()
        .from(portfolioProjects)
        .where(
          and(
            eq(portfolioProjects.slug, slug),
            eq(portfolioProjects.status, "published"),
          ),
        )
        .limit(1),
    [] as (typeof portfolioProjects.$inferSelect)[],
  );

  const row = rows[0];
  if (!row) return staticProjects.find((item) => item.slug === slug) ?? null;

  return hydrateProject(row);
}

/* ------------------------------------------------------------------ *
 * Blog
 * ------------------------------------------------------------------ */

function postFromRow(row: typeof blogPosts.$inferSelect): PostRecord {
  const stored = (row.content ?? {}) as Record<string, unknown>;

  return normalisePost({
    ...stored,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    category: row.categorySlug ?? "",
    tags: row.tags ?? [],
    date:
      typeof stored.date === "string" && stored.date
        ? stored.date
        : row.publishedAt
          ? formatPublishedDate(row.publishedAt)
          : "",
    publishedAt: row.publishedAt ? row.publishedAt.toISOString() : "",
    updatedAt:
      typeof stored.updatedAt === "string" && stored.updatedAt
        ? stored.updatedAt
        : row.updatedAt
          ? row.updatedAt.toISOString()
          : undefined,
    readingTime: row.readingTime ?? "",
    image: row.image ?? DEFAULT_IMAGE,
    imageAlt: row.imageAlt ?? row.title,
    featured: row.featured,
    author: stored.author,
    body: (row.body ?? []) as unknown,
    references: (row.references ?? []) as unknown,
  } as Partial<PostShape> & Record<string, unknown>);
}

export async function getPosts(): Promise<PostRecord[]> {
  const rows = await safeQuery(
    "blog posts",
    async () =>
      await db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.status, "published"))
        .orderBy(desc(blogPosts.publishedAt)),
    [] as (typeof blogPosts.$inferSelect)[],
  );

  if (!rows.length) return staticPosts;
  return rows.map(postFromRow);
}

export async function getPost(slug: string): Promise<PostRecord | null> {
  const rows = await safeQuery(
    `blog post ${slug}`,
    async () =>
      await db
        .select()
        .from(blogPosts)
        .where(
          and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published")),
        )
        .limit(1),
    [] as (typeof blogPosts.$inferSelect)[],
  );

  const row = rows[0];
  if (!row) return staticPosts.find((item) => item.slug === slug) ?? null;
  return postFromRow(row);
}

export async function getBlogCategories() {
  return await safeQuery(
    "blog categories",
    async () =>
      await db
        .select()
        .from(blogCategories)
        .orderBy(asc(blogCategories.displayOrder)),
    [] as (typeof blogCategories.$inferSelect)[],
  );
}

/** Everything the blog index needs: posts, categories and the tag list. */
export async function getBlogIndex() {
  const posts = await getPosts();

  const categories = await safeQuery(
    "blog categories",
    async () =>
      await db
        .select({ slug: blogCategories.slug, name: blogCategories.name })
        .from(blogCategories)
        .orderBy(asc(blogCategories.displayOrder)),
    [] as { slug: string; name: string }[],
  );

  const categoryList = categories.length
    ? categories
    : Array.from(
        new Map(
          posts.map((post) => [post.category, { slug: post.category, name: post.category }]),
        ).values(),
      );

  const tags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();

  return { posts, categories: categoryList, tags };
}

/** A single article together with the navigation around it. */
export async function getPostBundle(slug: string) {
  const [post, allPosts] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) return null;

  const index = allPosts.findIndex((item) => item.slug === post.slug);
  const next =
    index >= 0 && allPosts.length > 1
      ? allPosts[(index + 1) % allPosts.length]
      : null;

  const related = allPosts
    .filter(
      (item) =>
        item.slug !== post.slug &&
        (item.category === post.category ||
          item.tags.some((tag) => post.tags.includes(tag))),
    )
    .slice(0, 3);

  const categories = await getBlogCategories();
  const categoryName =
    categories.find((category) => category.slug === post.category)?.name ??
    post.category;

  return { post, allPosts, next, related, categoryName };
}

/* ------------------------------------------------------------------ *
 * SEO metadata
 * ------------------------------------------------------------------ */

export type SeoMetadataShape = {
  seoTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  noindex: boolean;
};

/**
 * The search listing the owner saved for one page.
 *
 * The `entityType` and `slug` must match what was chosen in the dashboard.
 * Records may also be matched by their number, which is how a service or an
 * article is normally linked.
 */
export async function getSeoMetadata(
  entityType: string,
  slug: string,
  entityId?: number,
): Promise<SeoMetadataShape | null> {
  const rows = await safeQuery(
    `seo metadata ${entityType} ${slug}`,
    async () =>
      await db
        .select()
        .from(seoMetadata)
        .where(
          and(
            eq(seoMetadata.entityType, entityType),
            entityId
              ? or(
                  eq(seoMetadata.slug, slug),
                  eq(seoMetadata.entityId, entityId),
                )
              : eq(seoMetadata.slug, slug),
          ),
        )
        .orderBy(desc(seoMetadata.updatedAt))
        .limit(1),
    [] as (typeof seoMetadata.$inferSelect)[],
  );

  const row = rows[0];
  if (!row) return null;

  return {
    seoTitle: row.seoTitle,
    metaDescription: row.metaDescription,
    canonicalUrl: row.canonicalUrl,
    ogTitle: row.ogTitle,
    ogDescription: row.ogDescription,
    ogImage: row.ogImage,
    noindex: row.noindex,
  };
}

/* ------------------------------------------------------------------ *
 * FAQs and testimonials
 * ------------------------------------------------------------------ */

/**
 * The questions shown on a page.
 *
 * A question belongs to the page named in its `pageSlug`, so a question saved
 * for "/" appears on the homepage. Questions filed under the "company"
 * category are shared, so they are shown on the homepage alongside its own.
 * The static list is used only when the database holds no questions at all.
 */
export async function getFaqs(pageSlug?: string): Promise<FaqRecord[]> {
  const rows = await safeQuery(
    "faqs",
    async () =>
      await db
        .select()
        .from(cmsFaqs)
        .where(eq(cmsFaqs.status, "published"))
        .orderBy(asc(cmsFaqs.displayOrder)),
    [] as (typeof cmsFaqs.$inferSelect)[],
  );

  if (!rows.length) return staticCompanyFaqs;

  const wanted = pageSlug ?? "/";
  const matched = rows.filter(
    (row) =>
      row.pageSlug === wanted ||
      (wanted === "/" && row.category?.toLowerCase() === "company"),
  );

  return matched.map((row) => ({
    question: row.question,
    answer: row.answer,
  }));
}

export async function getTestimonials(): Promise<TestimonialRecord[]> {
  const rows = await safeQuery(
    "testimonials",
    async () =>
      await db
        .select()
        .from(cmsTestimonials)
        .where(
          and(
            eq(cmsTestimonials.approved, true),
            eq(cmsTestimonials.status, "published"),
          ),
        )
        .orderBy(asc(cmsTestimonials.displayOrder)),
    [] as (typeof cmsTestimonials.$inferSelect)[],
  );

  if (!rows.length) return approvedTestimonials;

  return rows.map((row) => ({
    quote: row.quote,
    name: row.name,
    role: row.role ?? "",
    company: row.company ?? "",
    country: row.country ?? undefined,
    service: row.service ?? "",
    approved: true,
  }));
}

/* ------------------------------------------------------------------ *
 * Pages and sections (visual page builder)
 * ------------------------------------------------------------------ */

export type PageSectionShape = {
  id: number;
  blockType: string;
  title: string | null;
  subtitle: string | null;
  content: Record<string, unknown>;
  settings: Record<string, unknown>;
  isVisible: boolean;
  sortOrder: number;
};

export async function getPageSections(
  pageSlug: string,
): Promise<PageSectionShape[] | null> {
  const rows = await safeQuery(
    `page sections ${pageSlug}`,
    async () => {
      const pageRows = await db
        .select()
        .from(pages)
        .where(and(eq(pages.slug, pageSlug), eq(pages.status, "published")))
        .limit(1);
      const page = pageRows[0];
      if (!page) return [];
      return await db
        .select()
        .from(pageSections)
        .where(eq(pageSections.pageId, page.id))
        .orderBy(asc(pageSections.sortOrder));
    },
    [] as (typeof pageSections.$inferSelect)[],
  );

  if (!rows.length) return null;

  return rows.map((row) => ({
    id: row.id,
    blockType: row.blockType,
    title: row.title,
    subtitle: row.subtitle,
    content: (row.content ?? {}) as Record<string, unknown>,
    settings: (row.settings ?? {}) as Record<string, unknown>,
    isVisible: row.isVisible,
    sortOrder: row.sortOrder,
  }));
}

/** Slugs of every published page, used by the sitemap. */
export async function getPublishedPageSlugs(): Promise<string[]> {
  const rows = await safeQuery(
    "published pages",
    async () =>
      await db
        .select({ slug: pages.slug })
        .from(pages)
        .where(eq(pages.status, "published")),
    [] as { slug: string }[],
  );
  return rows.map((row) => row.slug);
}

/** Look up the published slugs of a set of collections in one pass. */
export async function getPublishedCollectionSlugs() {
  const [serviceRows, industryRows, projectRows, postRows] = await safeQuery(
    "collection slugs",
    async () =>
      await Promise.all([
        db
          .select({ slug: cmsServices.slug })
          .from(cmsServices)
          .where(eq(cmsServices.status, "published")),
        db
          .select({ slug: cmsIndustries.slug })
          .from(cmsIndustries)
          .where(eq(cmsIndustries.status, "published")),
        db
          .select({ slug: portfolioProjects.slug })
          .from(portfolioProjects)
          .where(eq(portfolioProjects.status, "published")),
        db
          .select({ slug: blogPosts.slug })
          .from(blogPosts)
          .where(eq(blogPosts.status, "published")),
      ]),
    [
      [] as { slug: string }[],
      [] as { slug: string }[],
      [] as { slug: string }[],
      [] as { slug: string }[],
    ] as [
      { slug: string }[],
      { slug: string }[],
      { slug: string }[],
      { slug: string }[],
    ],
  );

  return {
    services: serviceRows.map((row) => row.slug),
    industries: industryRows.map((row) => row.slug),
    projects: projectRows.map((row) => row.slug),
    posts: postRows.map((row) => row.slug),
  };
}

function formatPublishedDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
