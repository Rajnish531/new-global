import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/primitives";
import { Hero } from "@/components/home/Hero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeSolutions } from "@/components/home/HomeSolutions";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomePortfolio } from "@/components/home/HomePortfolio";
import { HomeTech } from "@/components/home/HomeTech";
import { HomeWhy } from "@/components/home/HomeWhy";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { HomeContact } from "@/components/home/HomeContact";
import { getFaqs } from "@/lib/content";
import type { BlockProps } from "./BlockRenderer";

/**
 * Home page blocks.
 *
 * These reuse the components the live homepage is built from, so the
 * published design is preserved exactly. The dashboard can reorder them,
 * hide them and override their headings.
 */

export function HomeHeroBlock({ title, subtitle, content }: BlockProps) {
  return (
    <Hero
      headline={title ?? undefined}
      subcopy={subtitle ?? content.text ?? undefined}
      primaryLabel={content.ctaLabel ?? undefined}
      primaryHref={content.ctaHref ?? undefined}
      secondaryLabel={content.linkLabel ?? undefined}
      secondaryHref={content.linkHref ?? undefined}
    />
  );
}

export function HomeAboutBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeAbout
      title={title ?? undefined}
      body={subtitle ?? content.text ?? undefined}
    />
  );
}

export async function HomeServicesBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeServices
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export function HomeSolutionsBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeSolutions
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export async function HomeIndustriesBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeIndustries
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export async function HomePortfolioBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomePortfolio
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export function HomeTechBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeTech
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export function HomeWhyBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeWhy
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export function HomeProcessBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeProcess
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export async function HomeTestimonialsBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeTestimonials
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export function HomeContactBlock({ title, subtitle, content }: BlockProps) {
  return (
    <HomeContact
      eyebrow={content.heading ?? undefined}
      title={title ?? undefined}
      description={subtitle ?? content.text ?? undefined}
    />
  );
}

export async function HomeFaqBlock({ title, subtitle, content }: BlockProps) {
  const faqs = await getFaqs("/");
  const items = content.items?.length
    ? content.items.map((item) => ({
        question: item.title ?? "",
        answer: item.description ?? "",
      }))
    : faqs;

  if (!items.length) return null;

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="gi-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            tone="light"
            eyebrow={content.heading ?? "Client questions"}
            title={title ?? "Frequently asked questions"}
            description={
              subtitle ??
              content.text ??
              "The questions we are asked most often in discovery calls, answered honestly rather than optimistically."
            }
          />
        </Reveal>
        <Reveal delay={0.1}>
          <FaqAccordion items={items} tone="light" />
        </Reveal>
      </div>
    </section>
  );
}
