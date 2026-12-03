/**
 * The block catalogue for the dashboard.
 *
 * This holds the plain descriptions of every block without importing the
 * rendering components, so the dashboard can offer blocks on the client
 * without pulling server-side data code into the browser.
 *
 * The list matches `src/components/blocks/registry.ts`, which is what the
 * public site actually renders.
 */

export type BlockFieldFlags = {
  title?: boolean;
  subtitle?: boolean;
  eyebrow?: boolean;
  body?: boolean;
  text?: boolean;
  image?: boolean;
  imageAlt?: boolean;
  cta?: boolean;
  secondaryCta?: boolean;
  items?: boolean;
  columns?: boolean;
  layout?: boolean;
  background?: boolean;
};

export type BlockDefinition = {
  type: string;
  label: string;
  description: string;
  group: "Home" | "General";
  fields: BlockFieldFlags;
};

export const BLOCK_CATALOGUE: BlockDefinition[] = [
  {
    type: "homeHero",
    label: "Homepage hero",
    description:
      "The banner at the top of the homepage, with the headline, supporting text and the two buttons.",
    group: "Home",
    fields: {
      title: true,
      subtitle: true,
      text: true,
      cta: true,
      secondaryCta: true,
    },
  },
  {
    type: "homeAbout",
    label: "Homepage about",
    description:
      "The company introduction with the image, the promise and the pillars.",
    group: "Home",
    fields: { title: true, subtitle: true },
  },
  {
    type: "homeServices",
    label: "Homepage services",
    description:
      "The grid of services, filled in automatically from your services list.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeSolutions",
    label: "Homepage solutions",
    description: "The four business solutions with their supporting points.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeIndustries",
    label: "Homepage industries",
    description:
      "The industries you serve, filled in from your industries list.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homePortfolio",
    label: "Homepage work",
    description: "The selected projects, filled in from your portfolio.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeTech",
    label: "Homepage technologies",
    description: "The technology groups you work with.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeWhy",
    label: "Homepage why us",
    description: "The reasons to choose you, with the sticky detail panel.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeProcess",
    label: "Homepage process",
    description: "The stages of your delivery method, in order.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeTestimonials",
    label: "Homepage testimonials",
    description:
      "Client feedback. Only quotes you have approved for publication are shown.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeFaq",
    label: "Homepage questions",
    description:
      "The frequently asked questions, filled in from your FAQ list.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeContact",
    label: "Homepage contact",
    description: "The contact band with the enquiry form.",
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "hero",
    label: "Hero banner",
    description:
      "The large banner at the top of a page, with a headline, supporting text and buttons.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      text: true,
      body: true,
      image: true,
      imageAlt: true,
      cta: true,
      secondaryCta: true,
      background: true,
    },
  },
  {
    type: "imageText",
    label: "Image and text",
    description: "An image beside a heading and a paragraph.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      text: true,
      image: true,
      imageAlt: true,
      secondaryCta: true,
      layout: true,
      background: true,
    },
  },
  {
    type: "featureCards",
    label: "Feature cards",
    description: "A grid of cards, each with a title and a short description.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      columns: true,
      background: true,
    },
  },
  {
    type: "statistics",
    label: "Statistics",
    description: "A row of figures. Use only numbers you can evidence.",
    group: "General",
    fields: { title: true, items: true, background: true },
  },
  {
    type: "serviceGrid",
    label: "Service grid",
    description: "Cards linking to the services you offer.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "portfolioGrid",
    label: "Portfolio grid",
    description: "Cards showing selected portfolio projects.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "testimonials",
    label: "Testimonials",
    description:
      "Client quotes. Only publish quotes you have written permission to use.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "team",
    label: "Team",
    description: "The roles and people who deliver the work.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "faq",
    label: "Frequently asked questions",
    description: "Questions and answers in an expandable list.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "blogGrid",
    label: "Blog grid",
    description: "Cards linking to your latest articles.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "processSteps",
    label: "Process steps",
    description: "The stages of your delivery method, in order.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      eyebrow: true,
      items: true,
      background: true,
    },
  },
  {
    type: "ctaBanner",
    label: "Call to action banner",
    description: "A closing band asking the visitor to get in touch.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      cta: true,
      secondaryCta: true,
    },
  },
  {
    type: "richText",
    label: "Text",
    description: "Plain writing with an optional bullet list.",
    group: "General",
    fields: {
      title: true,
      subtitle: true,
      body: true,
      items: true,
      background: true,
    },
  },
];

export function blockDefinition(type: string) {
  return BLOCK_CATALOGUE.find((block) => block.type === type) ?? null;
}

/** The layout variants the owner may choose from. */
export const LAYOUT_VARIANTS = [
  { value: "default", label: "Standard" },
  { value: "split", label: "Split (image on the left)" },
  { value: "centered", label: "Centred" },
  { value: "compact", label: "Compact" },
  { value: "wide", label: "Wide" },
];

/** The background variants the owner may choose from. */
export const BACKGROUND_VARIANTS = [
  { value: "white", label: "White" },
  { value: "cloud", label: "Light grey" },
  { value: "ink", label: "Near black" },
  { value: "navy", label: "Dark navy" },
  { value: "brand", label: "Brand tinted" },
];
