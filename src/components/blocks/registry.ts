import type { ComponentType, ReactNode } from "react";
import {
  BlogGridBlock,
  CtaBannerBlock,
  FaqBlock,
  FeatureCardsBlock,
  HeroBlock,
  ImageTextBlock,
  PortfolioGridBlock,
  ProcessStepsBlock,
  RichTextBlock,
  ServiceGridBlock,
  StatisticsBlock,
  TeamBlock,
  TestimonialsBlock,
  type BlockProps,
} from "./BlockRenderer";
import {
  HomeAboutBlock,
  HomeContactBlock,
  HomeFaqBlock,
  HomeHeroBlock,
  HomeIndustriesBlock,
  HomePortfolioBlock,
  HomeProcessBlock,
  HomeServicesBlock,
  HomeSolutionsBlock,
  HomeTechBlock,
  HomeTestimonialsBlock,
  HomeWhyBlock,
} from "./HomeBlocks";

/**
 * The block registry.
 *
 * The admin dashboard can only offer the blocks listed here, and the public
 * site renders exactly these blocks. That keeps the two in step and means no
 * arbitrary markup or script can reach the page.
 */
export const BLOCK_LIBRARY: {
  type: string;
  label: string;
  description: string;
  component: ComponentType<BlockProps> | ((props: BlockProps) => Promise<ReactNode>);
  /** Which editable fields the admin form shows for this block. */
  fields: {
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
  /** Shown in the "add a block" list. */
  group: "Home" | "General";
}[] = [
  {
    type: "homeHero",
    label: "Homepage hero",
    description:
      "The banner at the top of the homepage, with the headline, supporting text and the two buttons.",
    component: HomeHeroBlock,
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
    description: "The company introduction with the image, the promise and the pillars.",
    component: HomeAboutBlock,
    group: "Home",
    fields: { title: true, subtitle: true },
  },
  {
    type: "homeServices",
    label: "Homepage services",
    description: "The grid of services, filled in automatically from your services list.",
    component: HomeServicesBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeSolutions",
    label: "Homepage solutions",
    description: "The four business solutions with their supporting points.",
    component: HomeSolutionsBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeIndustries",
    label: "Homepage industries",
    description: "The industries you serve, filled in from your industries list.",
    component: HomeIndustriesBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homePortfolio",
    label: "Homepage work",
    description: "The selected projects, filled in from your portfolio.",
    component: HomePortfolioBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeTech",
    label: "Homepage technologies",
    description: "The technology groups you work with.",
    component: HomeTechBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeWhy",
    label: "Homepage why us",
    description: "The reasons to choose you, with the sticky detail panel.",
    component: HomeWhyBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeProcess",
    label: "Homepage process",
    description: "The stages of your delivery method, in order.",
    component: HomeProcessBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeTestimonials",
    label: "Homepage testimonials",
    description:
      "Client feedback. Only quotes you have approved for publication are shown.",
    component: HomeTestimonialsBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeFaq",
    label: "Homepage questions",
    description: "The frequently asked questions, filled in from your FAQ list.",
    component: HomeFaqBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "homeContact",
    label: "Homepage contact",
    description: "The contact band with the enquiry form.",
    component: HomeContactBlock,
    group: "Home",
    fields: { title: true, subtitle: true, eyebrow: true },
  },
  {
    type: "hero",
    label: "Hero banner",
    description:
      "The large banner at the top of a page, with a headline, supporting text and buttons.",
    component: HeroBlock,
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
    component: ImageTextBlock,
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
    component: FeatureCardsBlock,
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
    component: StatisticsBlock,
    group: "General",
    fields: { title: true, items: true, background: true },
  },
  {
    type: "serviceGrid",
    label: "Service grid",
    description: "Cards linking to the services you offer.",
    component: ServiceGridBlock,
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
    component: PortfolioGridBlock,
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
    component: TestimonialsBlock,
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
    component: TeamBlock,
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
    component: FaqBlock,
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
    component: BlogGridBlock,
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
    component: ProcessStepsBlock,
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
    component: CtaBannerBlock,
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
    component: RichTextBlock,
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

export const BLOCK_TYPES = BLOCK_LIBRARY.map((block) => block.type);

export function blockDefinition(type: string) {
  return BLOCK_LIBRARY.find((block) => block.type === type) ?? null;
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
