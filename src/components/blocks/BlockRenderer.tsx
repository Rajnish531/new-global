import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import {
  getBlogIndex,
  getFaqs,
  getProjects,
  getServices,
  getTestimonials,
} from "@/lib/content";
import {
  CTABand,
  Eyebrow,
  GhostLink,
  PrimaryLink,
  SectionHeading,
} from "@/components/site/primitives";

export type BlockItem = {
  title?: string;
  description?: string;
  value?: string;
  label?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
  icon?: string;
};

export type BlockContent = {
  /** Where a block pulls its data from, e.g. the FAQ source page path. */
  source?: string;
  body?: string;
  heading?: string;
  text?: string;
  image?: string;
  imageAlt?: string;
  linkLabel?: string;
  linkHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: BlockItem[];
};

export type BlockSettings = {
  layout?: string;
  background?: string;
  eyebrow?: string;
  columns?: number;
  ctaStyle?: string;
};

export type BlockProps = {
  title?: string | null;
  subtitle?: string | null;
  content: BlockContent;
  settings: BlockSettings;
};

function tone(background: string | undefined) {
  return background === "white" || background === "cloud" ? "light" : "dark";
}

function surface(background: string | undefined) {
  switch (background) {
    case "cloud":
      return "bg-brand-cloud text-ink";
    case "ink":
      return "bg-ink text-white";
    case "navy":
      return "bg-navy text-white";
    default:
      return "bg-white text-ink";
  }
}

/* ------------------------------------------------------------------ *
 * Hero
 * ------------------------------------------------------------------ */

export function HeroBlock({ title, subtitle, content, settings }: BlockProps) {
  const heading = title ?? "Software That Fits the Way Your Business Works.";
  const intro =
    subtitle ??
    content.text ??
    "We build websites, business software and digital solutions that help companies manage their work more effectively.";

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0 gi-grid-lines opacity-80" />
      <div className="gi-container relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <div className="max-w-[620px]">
          {settings.eyebrow ? (
            <Eyebrow tone="dark">{settings.eyebrow}</Eyebrow>
          ) : null}
          <h1 className="gi-text-balance mt-7 font-display text-[36px] font-extrabold leading-[1.06] text-white sm:text-[50px] lg:text-[60px]">
            {heading}
          </h1>
          <p className="gi-text-pretty mt-6 max-w-xl text-[16px] leading-relaxed text-white/62 sm:text-[17.5px]">
            {intro}
          </p>

          {content.ctaLabel || content.linkLabel ? (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              {content.ctaLabel && content.ctaHref ? (
                <PrimaryLink href={content.ctaHref}>{content.ctaLabel}</PrimaryLink>
              ) : null}
              {content.linkLabel && content.linkHref ? (
                <GhostLink href={content.linkHref}>{content.linkLabel}</GhostLink>
              ) : null}
            </div>
          ) : null}

          {content.body ? (
            <p className="gi-text-pretty mt-6 max-w-xl text-[15px] leading-relaxed text-white/50">
              {content.body}
            </p>
          ) : null}
        </div>

        {content.image ? (
          <div className="relative overflow-hidden rounded-[22px] border border-white/12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.image}
              alt={content.imageAlt ?? ""}
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Image and text
 * ------------------------------------------------------------------ */

export function ImageTextBlock({ title, subtitle, content, settings }: BlockProps) {
  const heading = title ?? content.heading ?? "";
  const body = subtitle ?? content.text ?? content.body ?? "";
  const reverse = settings.layout === "split";

  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className={reverse ? "lg:order-2" : ""}>
          {content.image ? (
            <div className="overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={content.image}
                alt={content.imageAlt ?? ""}
                className="h-[300px] w-full object-cover"
              />
            </div>
          ) : null}
        </Reveal>
        <Reveal delay={0.1} className={reverse ? "lg:order-1" : ""}>
          {settings.eyebrow ? (
            <Eyebrow tone={tone(settings.background)}>{settings.eyebrow}</Eyebrow>
          ) : null}
          <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight sm:text-[34px]">
            {heading}
          </h2>
          {body ? (
            <p className="gi-text-pretty mt-4 text-[15.5px] leading-relaxed text-brand-slate">
              {body}
            </p>
          ) : null}
          {content.linkLabel && content.linkHref ? (
            <Link
              href={content.linkHref}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-ink/12 px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-all duration-300 hover:border-brand-blue hover:bg-brand-blue hover:text-white"
            >
              {content.linkLabel}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Feature cards
 * ------------------------------------------------------------------ */

export function FeatureCardsBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const items = content.items ?? [];
  const columns = Math.min(Math.max(settings.columns ?? 3, 1), 4);
  const grid = {
    1: "grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
              align="center"
            />
          </Reveal>
        ) : null}
        <div className={`mt-12 grid gap-5 ${grid}`}>
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.06}>
              <div className="h-full rounded-2xl border border-brand-line bg-white p-7 transition-shadow duration-300 hover:shadow-[0_26px_60px_-40px_rgba(8,11,16,0.5)]">
                {item.value ? (
                  <p className="font-display text-[30px] font-extrabold text-brand-blue">
                    {item.value}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-[16.5px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-3 text-[14px] leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Statistics
 * ------------------------------------------------------------------ */

export function StatisticsBlock({ title, content, settings }: BlockProps) {
  const items = content.items ?? [];
  return (
    <section className={`${surface(settings.background)} py-16 lg:py-20`}>
      <div className="gi-container">
        {title ? (
          <h2 className="text-center font-display text-[24px] font-extrabold sm:text-[30px]">
            {title}
          </h2>
        ) : null}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.label ?? index} delay={index * 0.06}>
              <div className="text-center">
                <p className="font-display text-[38px] font-extrabold text-brand-blue">
                  {item.value}
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-brand-slate">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Service grid
 * ------------------------------------------------------------------ */

export async function ServiceGridBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const items = content.items?.length
    ? content.items
    : (await getServices()).map((service) => ({
        title: service.name,
        description: service.short,
        href: `/services/${service.slug}`,
      }));
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
            />
          </Reveal>
        ) : null}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-6">
                <h3 className="font-display text-[16.5px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                ) : null}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-blue"
                  >
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Portfolio grid
 * ------------------------------------------------------------------ */

export async function PortfolioGridBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const items = content.items?.length
    ? content.items
    : (await getProjects()).map((project) => ({
        title: project.name,
        description: project.summary,
        image: project.image,
        imageAlt: project.imageAlt,
        href: `/portfolio/${project.slug}`,
      }));
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
            />
          </Reveal>
        ) : null}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.06}>
              <Link
                href={item.href ?? "#"}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white"
              >
                {item.image ? (
                  <div className="overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? ""}
                      className="h-[200px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[16.5px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-blue">
                    {item.title}
                  </h3>
                  {item.description ? (
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-brand-slate">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Testimonials
 * ------------------------------------------------------------------ */

export async function TestimonialsBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const items = content.items?.length
    ? content.items
    : (await getTestimonials()).map((testimonial) => ({
        description: testimonial.quote,
        title: testimonial.name,
        label: [testimonial.role, testimonial.company]
          .filter(Boolean)
          .join(", "),
      }));
  if (!items.length) return null;
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
              align="center"
            />
          </Reveal>
        ) : null}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.07}>
              <figure className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-7">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ink/85">
                  {item.description}
                </blockquote>
                <figcaption className="mt-6 border-t border-brand-line pt-5">
                  <p className="font-display text-[14.5px] font-bold text-ink">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-brand-slate">
                    {item.label}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Team
 * ------------------------------------------------------------------ */

export function TeamBlock({ title, subtitle, content, settings }: BlockProps) {
  const items = content.items ?? [];
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
              align="center"
            />
          </Reveal>
        ) : null}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-brand-line bg-white p-6">
                <h3 className="font-display text-[16px] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-brand-blue">
                  {item.label}
                </p>
                {item.description ? (
                  <p className="mt-3 text-[13.5px] leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * FAQ
 * ------------------------------------------------------------------ */

export async function FaqBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const items = content.items?.length
    ? content.items.map((item) => ({
        title: item.title ?? "",
        description: item.description ?? "",
      }))
    : (await getFaqs(content.source)).map((faq) => ({
        title: faq.question,
        description: faq.answer,
      }));
  if (!items.length) return null;
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            tone={tone(settings.background)}
            eyebrow={settings.eyebrow}
            title={title ?? "Frequently asked questions"}
            description={subtitle ?? content.text}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="divide-y border-brand-line">
            {items.map((item, index) => (
              <div key={item.title ?? index} className="py-5">
                <p className="font-display text-[16px] font-bold leading-snug text-ink">
                  {item.title}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Blog grid
 * ------------------------------------------------------------------ */

export async function BlogGridBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const { posts, categories } = await getBlogIndex();
  const items = content.items?.length
    ? content.items
    : posts.slice(0, 6).map((post) => ({
        title: post.title,
        description: post.excerpt,
        image: post.image,
        imageAlt: post.imageAlt,
        href: `/blog/${post.slug}`,
        label:
          categories.find((category) => category.slug === post.category)?.name ??
          post.category,
      }));
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
            />
          </Reveal>
        ) : null}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.06}>
              <Link
                href={item.href ?? "#"}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white"
              >
                {item.image ? (
                  <div className="overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.imageAlt ?? ""}
                      className="h-[180px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-blue">
                    {item.label}
                  </span>
                  <h3 className="mt-2 font-display text-[16.5px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-blue">
                    {item.title}
                  </h3>
                  {item.description ? (
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-brand-slate">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * CTA banner
 * ------------------------------------------------------------------ */

export function CtaBannerBlock({
  title,
  subtitle,
  content,
}: BlockProps) {
  if (!title) return null;
  return (
    <CTABand
      title={title}
      description={subtitle ?? content.text ?? ""}
      primaryLabel={content.ctaLabel ?? "Discuss Your Project"}
      primaryHref={content.ctaHref ?? "/contact"}
      secondaryLabel={content.linkLabel ?? "Explore Our Solutions"}
      secondaryHref={content.linkHref ?? "/services"}
    />
  );
}

/* ------------------------------------------------------------------ *
 * Rich text
 * ------------------------------------------------------------------ */

export function RichTextBlock({ title, subtitle, content, settings }: BlockProps) {
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container max-w-3xl">
        {title ? (
          <h2 className="font-display text-[28px] font-extrabold leading-tight sm:text-[34px]">
            {title}
          </h2>
        ) : null}
        {subtitle ? (
          <p className="mt-4 text-[16px] leading-relaxed text-brand-slate">
            {subtitle}
          </p>
        ) : null}
        {content.body ? (
          <div className="gi-text-pretty mt-6 space-y-4 text-[15.5px] leading-relaxed text-brand-slate">
            {content.body.split(/\n{2,}/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        {content.items?.length ? (
          <ul className="mt-7 space-y-3">
            {content.items.map((item, index) => (
              <li key={index} className="flex gap-2.5 text-[14.5px] text-ink/80">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                {item.title}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Process steps
 * ------------------------------------------------------------------ */

export function ProcessStepsBlock({
  title,
  subtitle,
  content,
  settings,
}: BlockProps) {
  const items = content.items ?? [];
  return (
    <section className={`${surface(settings.background)} py-20 lg:py-24`}>
      <div className="gi-container">
        {title ? (
          <Reveal>
            <SectionHeading
              tone={tone(settings.background)}
              eyebrow={settings.eyebrow}
              title={title}
              description={subtitle ?? content.text}
            />
          </Reveal>
        ) : null}
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.title ?? index} delay={index * 0.06}>
              <div className="h-full bg-white p-7">
                <span className="font-display text-[12px] font-extrabold tracking-[0.14em] text-brand-blue">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[16.5px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
