import { authors as staticAuthors } from "@/data/post-authors";
import type { Author } from "@/data/post-authors";
import type { Industry } from "@/data/industries";
import type { Project, ProjectScreen } from "@/data/projects";
import type { Service, ServiceFaq } from "@/data/services";
import type { PostLink } from "@/data/posts";

/**
 * Safe shapes for every collection.
 *
 * The dashboard lets the owner create a record with only a name and an
 * address. The public pages, however, expect the full structure of a
 * service, industry, project or article. These defaults fill in whatever
 * the owner has not written yet, so a record created in the dashboard can
 * never break a public page.
 */

export type TitleDescription = { title: string; description: string };

const asText = (value: unknown): string =>
  typeof value === "string" ? value : "";

/** A list of plain strings, ignoring anything that is not a string. */
export function textList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

/** A list of `{ title, description }` pairs, ignoring malformed entries. */
export function itemList(value: unknown): TitleDescription[] {
  if (!Array.isArray(value)) return [];
  const result: TitleDescription[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    const title = asText(entry.title).trim();
    const description = asText(entry.description).trim();
    if (!title && !description) continue;
    result.push({ title, description });
  }
  return result;
}

/** A list of question and answer pairs. */
export function faqList(value: unknown): ServiceFaq[] {
  if (!Array.isArray(value)) return [];
  const result: ServiceFaq[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    const question = asText(entry.question).trim();
    const answer = asText(entry.answer).trim();
    if (!question) continue;
    result.push({ question, answer });
  }
  return result;
}

/** A list of label and value pairs, such as delivery details. */
export function labelValueList(
  value: unknown,
): { label: string; value: string }[] {
  if (!Array.isArray(value)) return [];
  const result: { label: string; value: string }[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    const label = asText(entry.label).trim();
    const entryValue = asText(entry.value).trim();
    if (!label) continue;
    result.push({ label, value: entryValue });
  }
  return result;
}

/** A list of project screen previews. */
export function screenList(value: unknown): ProjectScreen[] {
  if (!Array.isArray(value)) return [];
  const kinds: ProjectScreen["kind"][] = [
    "dashboard",
    "table",
    "calendar",
    "checkout",
    "mobile",
  ];

  const result: ProjectScreen[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    const title = asText(entry.title).trim();
    if (!title) continue;

    const kind = kinds.includes(entry.kind as ProjectScreen["kind"])
      ? (entry.kind as ProjectScreen["kind"])
      : "dashboard";

    const stats = Array.isArray(entry.stats)
      ? entry.stats
          .filter((stat): stat is Record<string, unknown> =>
            Boolean(stat) && typeof stat === "object",
          )
          .map((stat) => ({
            label: asText(stat.label),
            value: asText(stat.value),
            tone:
              stat.tone === "up" || stat.tone === "down" || stat.tone === "neutral"
                ? stat.tone
                : "neutral",
          }))
      : undefined;

    const rows = Array.isArray(entry.rows)
      ? entry.rows
          .filter((row): row is Record<string, unknown> =>
            Boolean(row) && typeof row === "object",
          )
          .map((row) => ({
            primary: asText(row.primary),
            secondary: asText(row.secondary),
            status: asText(row.status),
            tone:
              row.tone === "green" ||
              row.tone === "amber" ||
              row.tone === "blue" ||
              row.tone === "grey"
                ? row.tone
                : "grey",
          }))
      : undefined;

    result.push({
      title,
      caption: asText(entry.caption),
      kind,
      ...(stats?.length ? { stats } : {}),
      ...(rows?.length ? { rows } : {}),
    });
  }
  return result;
}

/* ------------------------------------------------------------------ *
 * Services
 * ------------------------------------------------------------------ */

export const SERVICE_DEFAULTS = {
  problemsTitle: "What we solve",
  capabilitiesTitle: "What we deliver",
  featuresTitle: "What is included",
  approachTitle: "How we work",
  technologiesTitle: "Technology",
  applicationsTitle: "Where it applies",
  examplesTitle: "In practice",
  deliveryTitle: "Delivery",
};

/** Fill in every part of a service the owner has not written yet. */
export function normaliseService(
  value: Partial<Service> & Record<string, unknown>,
): Service {
  return {
    slug: asText(value.slug),
    name: asText(value.name),
    navLabel: asText(value.navLabel) || asText(value.name),
    short: asText(value.short),
    tagline: asText(value.tagline),
    heroTitle: asText(value.heroTitle) || asText(value.name),
    heroIntro: asText(value.heroIntro) || asText(value.short),
    image: asText(value.image),
    imageAlt: asText(value.imageAlt),
    accent: (value.accent ?? "blue") as Service["accent"],
    problemsTitle:
      asText(value.problemsTitle) || SERVICE_DEFAULTS.problemsTitle,
    problems: itemList(value.problems),
    capabilitiesTitle:
      asText(value.capabilitiesTitle) || SERVICE_DEFAULTS.capabilitiesTitle,
    capabilities: itemList(value.capabilities),
    featuresTitle: asText(value.featuresTitle) || SERVICE_DEFAULTS.featuresTitle,
    features: textList(value.features),
    approachTitle: asText(value.approachTitle) || SERVICE_DEFAULTS.approachTitle,
    approach: itemList(value.approach),
    technologiesTitle:
      asText(value.technologiesTitle) || SERVICE_DEFAULTS.technologiesTitle,
    technologies: textList(value.technologies),
    applicationsTitle:
      asText(value.applicationsTitle) || SERVICE_DEFAULTS.applicationsTitle,
    applications: itemList(value.applications),
    examplesTitle: asText(value.examplesTitle) || SERVICE_DEFAULTS.examplesTitle,
    examples: itemList(value.examples),
    faqs: faqList(value.faqs),
    delivery: labelValueList(value.delivery),
  };
}

/* ------------------------------------------------------------------ *
 * Industries
 * ------------------------------------------------------------------ */

export const INDUSTRY_DEFAULTS = {
  challengesTitle: "The pressures",
  solutionsTitle: "What we build",
  approachTitle: "How we work",
  technologiesTitle: "Technology",
  modulesTitle: "Modules",
};

/** Fill in every part of an industry the owner has not written yet. */
export function normaliseIndustry(
  value: Partial<Industry> & Record<string, unknown>,
): Industry {
  return {
    slug: asText(value.slug),
    name: asText(value.name),
    navLabel: asText(value.navLabel) || asText(value.name),
    short: asText(value.short),
    headline: asText(value.headline) || asText(value.name),
    intro: asText(value.intro) || asText(value.short),
    image: asText(value.image),
    imageAlt: asText(value.imageAlt),
    accent: (value.accent ?? "blue") as Industry["accent"],
    challengesTitle:
      asText(value.challengesTitle) || INDUSTRY_DEFAULTS.challengesTitle,
    challenges: itemList(value.challenges),
    solutionsTitle:
      asText(value.solutionsTitle) || INDUSTRY_DEFAULTS.solutionsTitle,
    solutions: itemList(value.solutions),
    approachTitle: asText(value.approachTitle) || INDUSTRY_DEFAULTS.approachTitle,
    approach: itemList(value.approach),
    technologiesTitle:
      asText(value.technologiesTitle) || INDUSTRY_DEFAULTS.technologiesTitle,
    technologies: textList(value.technologies),
    modulesTitle: asText(value.modulesTitle) || INDUSTRY_DEFAULTS.modulesTitle,
    modules: textList(value.modules),
    relatedServices: textList(value.relatedServices),
    faqs: faqList(value.faqs),
    caseSlug: asText(value.caseSlug),
    caseNote: asText(value.caseNote),
  };
}

/* ------------------------------------------------------------------ *
 * Portfolio
 * ------------------------------------------------------------------ */

export const PROJECT_DEFAULTS = {
  scopeTitle: "Scope of work",
  approachTitle: "How this work was structured",
  modulesTitle: "Modules in scope",
};

/** Fill in every part of a portfolio entry the owner has not written yet. */
export function normaliseProject(
  value: Partial<Project> & Record<string, unknown>,
): Project {
  const kinds: Project["kind"][] = ["client", "internal", "concept"];
  const kind = kinds.includes(value.kind as Project["kind"])
    ? (value.kind as Project["kind"])
    : "concept";

  return {
    slug: asText(value.slug),
    name: asText(value.name),
    kind,
    kindLabel: asText(value.kindLabel),
    kindNote: asText(value.kindNote),
    sector: asText(value.sector),
    accent: (value.accent ?? "blue") as Project["accent"],
    summary: asText(value.summary),
    image: asText(value.image),
    imageAlt: asText(value.imageAlt),
    scope: textList(value.scope),
    challenge: asText(value.challenge),
    solution: asText(value.solution),
    approach: itemList(value.approach),
    modules: textList(value.modules),
    outcome: asText(value.outcome),
    outcomeNote: asText(value.outcomeNote),
    screens: screenList(value.screens),
    stack: textList(value.stack),
  };
}

/* ------------------------------------------------------------------ *
 * Blog
 * ------------------------------------------------------------------ */

export const FALLBACK_AUTHOR: Author = {
  name: "Global Infosoft",
  role: "Global Infosoft",
  bio: "Written by the Global Infosoft team.",
  initials: "GI",
};

/** A safe author card, taken from the static authors when one matches. */
export function normaliseAuthor(value: unknown): Author {
  if (!value || typeof value !== "object") return FALLBACK_AUTHOR;
  const entry = value as Record<string, unknown>;
  const name = asText(entry.name).trim();
  if (!name) return FALLBACK_AUTHOR;

  const known = Object.values(staticAuthors).find(
    (author) => author.name === name,
  );
  if (known) return known;

  return {
    name,
    role: asText(entry.role) || "Global Infosoft",
    bio: asText(entry.bio),
    initials: asText(entry.initials) || name.slice(0, 2).toUpperCase(),
  };
}

export type PostShape = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  author: Author;
  body: { heading: string; paragraphs: string[]; links?: PostLink[] }[];
  references?: PostLink[];
};

/** A list of safe links, dropping anything without a label and an address. */
function linkList(value: unknown): PostLink[] {
  if (!Array.isArray(value)) return [];
  const result: PostLink[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const entry = item as Record<string, unknown>;
    const label = asText(entry.label).trim();
    const href = asText(entry.href).trim();
    if (!label || !href) continue;
    result.push({ label, href, external: entry.external === true });
  }
  return result;
}

/** Fill in every part of an article the owner has not written yet. */
export function normalisePost(value: Partial<PostShape> & Record<string, unknown>): PostShape {
  const body = Array.isArray(value.body)
    ? value.body
        .filter((section): section is Record<string, unknown> =>
          Boolean(section) && typeof section === "object",
        )
        .map((section) => ({
          heading: asText(section.heading),
          paragraphs: textList(section.paragraphs),
          ...(linkList(section.links).length
            ? { links: linkList(section.links) }
            : {}),
        }))
        .filter(
          (section) => section.heading.length > 0 || section.paragraphs.length > 0,
        )
    : [];

  const references = linkList(value.references);

  return {
    slug: asText(value.slug),
    title: asText(value.title),
    excerpt: asText(value.excerpt),
    category: asText(value.category),
    tags: textList(value.tags),
    date: asText(value.date),
    publishedAt: asText(value.publishedAt),
    ...(value.updatedAt ? { updatedAt: asText(value.updatedAt) } : {}),
    readingTime: asText(value.readingTime),
    image: asText(value.image),
    imageAlt: asText(value.imageAlt),
    featured: value.featured === true,
    author: normaliseAuthor(value.author),
    body,
    references,
  };
}
