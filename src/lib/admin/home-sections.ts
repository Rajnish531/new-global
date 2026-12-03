/**
 * The homepage as a list of blocks.
 *
 * The homepage is built from the same hand-designed components as the rest of
 * the site, so the published page looks exactly as it always has. The owner
 * can reorder these, hide them, or override their headings in the dashboard.
 */

export type HomeSection = {
  blockType: string;
  title: string | null;
  subtitle: string | null;
  content: Record<string, unknown>;
  settings: Record<string, unknown>;
};

export const HOME_SECTIONS: HomeSection[] = [
  {
    blockType: "homeHero",
    title: null,
    subtitle: null,
    content: {
      ctaLabel: "Discuss Your Project",
      ctaHref: "/contact",
      linkLabel: "View Our Work",
      linkHref: "/portfolio",
    },
    settings: {},
  },
  {
    blockType: "homeAbout",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeServices",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeSolutions",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeIndustries",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homePortfolio",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeTech",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeWhy",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeProcess",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeTestimonials",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeFaq",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
  {
    blockType: "homeContact",
    title: null,
    subtitle: null,
    content: {},
    settings: {},
  },
];
