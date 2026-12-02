import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleCheck } from "lucide-react";
import { getService, services } from "@/data/services";
import { Reveal } from "@/components/site/Reveal";
import {
  CTABand,
  GhostLink,
  PageHero,
  PrimaryLink,
  SectionHeading,
  accentStyles,
} from "@/components/site/primitives";
import { JsonLd, absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: service.heroIntro,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const accent = accentStyles[service.accent];
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.name },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(breadcrumbs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            serviceType: service.name,
            description: service.heroIntro,
            url: absoluteUrl(`/services/${service.slug}`),
            image: service.image,
            provider: {
              "@type": "Organization",
              name: "Global Infosoft",
              url: absoluteUrl("/"),
            },
            areaServed: ["US", "GB", "Europe", "Middle East"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${service.name} capabilities`,
              itemListElement: service.capabilities.map((capability) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: capability.title,
                  description: capability.description,
                },
              })),
            },
          },
        ]}
      />
      <PageHero
        eyebrow={service.navLabel}
        title={service.heroTitle}
        description={service.heroIntro}
        image={service.image}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href="/contact">Discuss Your Project</PrimaryLink>
          <GhostLink href="/services">All services</GhostLink>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-7">
          {service.delivery.map((item) => (
            <div key={item.label}>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/35">
                {item.label}
              </p>
              <p className="mt-1 font-display text-[15px] font-bold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                tone="light"
                eyebrow="The context"
                title={service.needsTitle}
                description="Before we talk about features, it helps to name the situation precisely. These are the patterns we hear most often."
              />
            </Reveal>
            <div className="mt-10 space-y-4">
              {service.needs.map((need, i) => (
                <Reveal key={need} delay={i * 0.05}>
                  <div className="flex gap-4 rounded-2xl border border-brand-line bg-brand-cloud/60 p-5">
                    <span
                      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${accent.bg} text-white`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[14.5px] leading-relaxed text-ink/85">{need}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="sticky top-28 overflow-hidden rounded-[20px]">
              <Image
                src={service.image}
                alt={service.name}
                width={1200}
                height={800}
                className="h-[260px] w-full object-cover sm:h-[320px]"
              />
              <div className="border border-t-0 border-brand-line bg-white p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                  {service.featuresTitle}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2.5 text-[13.5px] leading-snug text-ink/80"
                    >
                      <CircleCheck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${accent.text}`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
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
              eyebrow="Delivery"
              title={service.capabilitiesTitle}
              description="How this work is actually carried out, phase by phase."
            />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((capability, i) => (
              <Reveal key={capability.title} delay={(i % 3) * 0.07}>
                <div className="h-full bg-navy p-7 transition-colors duration-400 hover:bg-navy-soft">
                  <span
                    className={`font-display text-[12px] font-extrabold tracking-[0.14em] ${accent.text}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-white">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {capability.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="In practice"
              title={service.examplesTitle}
              description="Composite examples drawn from typical engagements, described in terms of what changed operationally."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {service.examples.map((example, i) => (
              <Reveal key={example.title} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-7 transition-shadow duration-300 hover:shadow-[0_26px_60px_-40px_rgba(8,11,16,0.5)]">
                  <h3 className="font-display text-[17px] font-bold leading-snug text-ink">
                    {example.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-brand-slate">
                    {example.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Related services"
              title="Often combined with this work"
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((other, i) => (
              <Reveal key={other.slug} delay={i * 0.06}>
                <Link
                  href={`/services/${other.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-line p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-[0_24px_50px_-36px_rgba(8,11,16,0.45)]"
                >
                  <h3 className="font-display text-[16.5px] font-bold text-ink transition-colors group-hover:text-brand-blue">
                    {other.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-brand-slate">
                    {other.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/60 transition-colors group-hover:text-brand-blue">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={`Ready to explore ${service.name.toLowerCase()}?`}
        description="Share your requirements and we will respond with an honest assessment of what is realistic, what it takes and what it costs."
      />
    </>
  );
}
