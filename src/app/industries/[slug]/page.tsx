import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, Layers } from "lucide-react";
import {
  getIndustry,
  getIndustries,
  getProjects,
  getServices,
} from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import {
  CTABand,
  GhostLink,
  PageHero,
  PrimaryLink,
  SectionHeading,
  accentStyles,
} from "@/components/site/primitives";
import { JsonLd, absoluteUrl, breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const industries = await getIndustries();
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: `${industry.name} Software Solutions`,
    description: industry.intro,
    path: `/industries/${industry.slug}`,
    image: industry.image,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [industry, allProjects, allServices] = await Promise.all([
    getIndustry(slug),
    getProjects(),
    getServices(),
  ]);
  if (!industry) notFound();

  const accent = accentStyles[industry.accent];
  const relatedProject = allProjects.find(
    (project) => project.slug === industry.caseSlug,
  );
  const relatedServices = industry.relatedServices
    .map((serviceSlug) =>
      allServices.find((service) => service.slug === serviceSlug),
    )
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: industry.name },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(breadcrumbs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `${industry.name} software solutions`,
            serviceType: industry.name,
            description: industry.intro,
            url: absoluteUrl(`/industries/${industry.slug}`),
            image: industry.image,
            provider: {
              "@type": "Organization",
              name: "Global Infosoft",
              url: absoluteUrl("/"),
            },
            areaServed: { "@type": "AdministrativeArea", "name": "Worldwide (remote delivery)" },
          },
          faqLd(industry.faqs),
        ]}
      />
      <PageHero
        eyebrow={industry.navLabel}
        title={industry.headline}
        description={industry.intro}
        image={industry.image}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href="/contact">Discuss Your Project</PrimaryLink>
          <GhostLink href="/industries">All industries</GhostLink>
        </div>
      </PageHero>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                tone="light"
                eyebrow="The pressures"
                title={industry.challengesTitle}
                description="These are the patterns we hear from teams working in this sector. If one of them sounds familiar, we have probably solved it before."
              />
            </Reveal>
            <div className="mt-10 space-y-4">
              {industry.challenges.map((challenge, i) => (
                <Reveal key={challenge.title} delay={i * 0.05}>
                  <div className="rounded-2xl border border-brand-line bg-brand-cloud/60 p-5">
                    <div className="flex gap-4">
                      <span
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${accent.bg} text-white`}
                      >
                        <CircleCheck className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="font-display text-[14.5px] font-bold leading-snug text-ink">
                          {challenge.title}
                        </p>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-brand-slate">
                          {challenge.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[22px]">
              <Image
                src={industry.image}
                alt={industry.imageAlt}
                width={1400}
                height={933}
                className="h-[320px] w-full object-cover sm:h-[420px]"
              />
            </div>
            <div className="mt-6 rounded-2xl border border-brand-line bg-white p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                {industry.modulesTitle}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {industry.modules.map((module) => (
                  <span
                    key={module}
                    className="rounded-lg border border-brand-line bg-brand-cloud px-3 py-2 text-[12.5px] font-medium text-ink/75"
                  >
                    {module}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="What we build"
              title={industry.solutionsTitle}
              description="Solutions configured for this sector, developed to the same standards as everything else we ship."
            />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {industry.solutions.map((solution, i) => (
              <Reveal key={solution.title} delay={(i % 3) * 0.07}>
                <div className="h-full bg-navy p-7 transition-colors duration-400 hover:bg-navy-soft">
                  <span
                    className={`font-display text-[12px] font-extrabold tracking-[0.14em] ${accent.text}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-white">
                    {solution.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {solution.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                tone="light"
                eyebrow="How we work"
                title={industry.approachTitle}
              />
              <div className="mt-9 space-y-4">
                {industry.approach.map((step, i) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-brand-line bg-white p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-display text-[12px] font-extrabold tracking-[0.14em] ${accent.text}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-[16px] font-bold text-ink">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <SectionHeading
                tone="light"
                eyebrow="Technology"
                title={industry.technologiesTitle}
              />
              <div className="mt-9 flex flex-wrap gap-2">
                {industry.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-brand-line bg-white px-3 py-2 text-[12.5px] font-medium text-ink/75"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-12">
                <SectionHeading
                  tone="light"
                  eyebrow="Services in this sector"
                  title="Where we usually start"
                />
                <div className="mt-7 space-y-3">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-brand-line bg-white p-5 transition-all duration-300 hover:border-brand-blue/30 hover:shadow-[0_18px_44px_-32px_rgba(8,11,16,0.45)]"
                    >
                      <span>
                        <span className="block font-display text-[15px] font-bold text-ink transition-colors group-hover:text-brand-blue">
                          {service.name}
                        </span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-brand-slate">
                          {service.short}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-brand-slate transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-blue" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {relatedProject ? (
        <section className="bg-white py-20 lg:py-24">
          <div className="gi-container">
            <Reveal>
              <div className="flex flex-col gap-8 rounded-[22px] border border-brand-line bg-brand-cloud p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
                <div className="max-w-2xl">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <Layers className="h-5 w-5" />
                  </span>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    {relatedProject.kindLabel}
                  </p>
                  <h2 className="mt-2 font-display text-[24px] font-extrabold text-ink sm:text-[28px]">
                    {relatedProject.name}
                  </h2>
                  <p className="gi-text-pretty mt-3 text-[14.5px] leading-relaxed text-brand-slate">
                    {industry.caseNote}
                  </p>
                </div>
                <div className="shrink-0">
                  <PrimaryLink href={`/portfolio/${relatedProject.slug}`}>
                    Open the showcase
                  </PrimaryLink>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-10 rounded-2xl border border-dashed border-brand-blue/35 bg-brand-blue/[0.04] p-8">
                <h3 className="font-display text-[16.5px] font-bold text-ink">
                  A note on what you will see
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "Portfolio entries are labelled individually as client work, our own internal products, or concept demonstrations.",
                    "Sample data is used throughout so no real customer, booking or performance figure is implied.",
                    "Descriptions of outcomes describe what the approach is designed to achieve, not measured results.",
                  ].map((note) => (
                    <li
                      key={note}
                      className="flex gap-3 text-[13.5px] leading-relaxed text-brand-slate"
                    >
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Sector questions"
              title="Frequently asked questions"
              description={`What teams in this sector usually ask us before starting.`}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={industry.faqs} tone="light" />
          </Reveal>
        </div>
      </section>

      <CTABand
        title={`Planning something for ${industry.navLabel.toLowerCase()}?`}
        description="We will bring sector-specific questions, realistic timelines and an honest view of what technology will and will not fix."
      />
    </>
  );
}
