/**
 * The block types the dashboard is allowed to store.
 *
 * This list is the single source of truth shared by the admin API and the
 * renderer, so a block can never be saved that the public site cannot draw.
 * No raw CSS, HTML or scripts can be introduced through it.
 */

export const HOME_BLOCK_TYPES = [
  "homeHero",
  "homeAbout",
  "homeServices",
  "homeSolutions",
  "homeIndustries",
  "homePortfolio",
  "homeTech",
  "homeWhy",
  "homeProcess",
  "homeTestimonials",
  "homeFaq",
  "homeContact",
] as const;

export const GENERIC_BLOCK_TYPES = [
  "hero",
  "imageText",
  "serviceGrid",
  "featureCards",
  "statistics",
  "testimonials",
  "portfolioGrid",
  "team",
  "faq",
  "blogGrid",
  "ctaBanner",
  "contact",
  "richText",
  "industriesGrid",
  "logos",
  "processSteps",
] as const;

export const BLOCK_TYPES = [...GENERIC_BLOCK_TYPES, ...HOME_BLOCK_TYPES] as const;

export type BlockType = (typeof BLOCK_TYPES)[number];

export const LAYOUTS = ["default", "split", "centered", "compact", "wide"] as const;

export const BACKGROUNDS = ["white", "cloud", "ink", "navy", "brand"] as const;

export function isBlockType(value: unknown): value is BlockType {
  return typeof value === "string" && (BLOCK_TYPES as readonly string[]).includes(value);
}

export function isLayout(value: unknown): value is (typeof LAYOUTS)[number] {
  return typeof value === "string" && (LAYOUTS as readonly string[]).includes(value);
}

export function isBackground(value: unknown): value is (typeof BACKGROUNDS)[number] {
  return (
    typeof value === "string" && (BACKGROUNDS as readonly string[]).includes(value)
  );
}
