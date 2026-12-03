import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { SITE_URL } from "@/lib/seo";
import {
  getPublishedCollectionSlugs,
  getPublishedPageSlugs,
} from "@/lib/content";

export const dynamic = "force-dynamic";

const base = SITE_URL;

/**
 * The sitemap is built from what is actually published in the database, so a
 * page the owner publishes appears here without any code change.
 *
 * The original static list stays as the fallback: if the database cannot be
 * reached the sitemap is never empty and never points at a missing page.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const [pageSlugs, collections] = await Promise.all([
    getPublishedPageSlugs(),
    getPublishedCollectionSlugs(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/services", priority: 0.9 },
    { path: "/industries", priority: 0.9 },
    { path: "/portfolio", priority: 0.8 },
    { path: "/technologies", priority: 0.7 },
    { path: "/blog", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms-and-conditions", priority: 0.3 },
  ].map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));

  const pageRoutes: MetadataRoute.Sitemap = pageSlugs.map((slug) => ({
    url: `${base}${slug.startsWith("/") ? slug : `/${slug}`}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const serviceSlugs = collections.services.length
    ? collections.services
    : services.map((service) => service.slug);
  const industrySlugs = collections.industries.length
    ? collections.industries
    : industries.map((industry) => industry.slug);
  const projectSlugs = collections.projects.length
    ? collections.projects
    : projects.map((project) => project.slug);
  const postSlugs = collections.posts.length
    ? collections.posts
    : posts.map((post) => post.slug);

  const all: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...pageRoutes,
    ...serviceSlugs.map((slug) => ({
      url: `${base}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industrySlugs.map((slug) => ({
      url: `${base}/industries/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projectSlugs.map((slug) => ({
      url: `${base}/portfolio/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...postSlugs.map((slug) => ({
      url: `${base}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  // The same address must never appear twice in the sitemap.
  const seen = new Set<string>();
  return all.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
