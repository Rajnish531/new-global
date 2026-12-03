import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getServices } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
  accentStyles,
} from "@/components/site/primitives";
import { JsonLd, itemListLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Website development, custom software, ERP, CRM, mobile apps, e-commerce, cloud, IT support, SEO and digital marketing — designed and delivered by Global Infosoft.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <JsonLd
        data={
          [
          itemListLd(
          services.map((service) => ({
            name: service.name,
            url: `/services/${service.slug}`,
          })),
          "Global Infosoft services"
        ),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Services" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Technology services that move the numbers that matter"
        description="From the website a customer first sees to the systems your team runs the business on — we design, build and support the full stack of modern operations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container space-y-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line">
          {services.map((service, i) => {
            const accent = accentStyles[service.accent];
            const reverse = i % 2 === 1;
            return (
              <Reveal key={service.slug}>
                <div className="grid items-center gap-8 bg-white p-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:p-10">
                  <div className={reverse ? "lg:order-2" : ""}>
                    <div className="relative overflow-hidden rounded-2xl">
                      <Image
                        src={service.image}
                        alt={service.name}
                        width={1200}
                        height={800}
                        className="h-[240px] w-full object-cover transition-transform duration-[900ms] hover:scale-105 sm:h-[290px]"
                      />
                    </div>
                  </div>
                  <div className={reverse ? "lg:order-1" : ""}>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${accent.text}`}
                    >
                      {String(i + 1).padStart(2, "0")} — {service.navLabel}
                    </span>
                    <h2 className="mt-3 font-display text-[24px] font-extrabold leading-tight text-ink sm:text-[30px]">
                      {service.name}
                    </h2>
                    <p className="gi-text-pretty mt-3 text-[15px] leading-relaxed text-brand-slate">
                      {service.short}
                    </p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {service.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-[13px] leading-snug text-ink/70"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bg}`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group mt-7 inline-flex items-center gap-2 rounded-full border border-ink/12 px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-all duration-300 hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                    >
                      View {service.navLabel.toLowerCase()}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="How engagements work"
              title="One model, three ways to work together"
              description="The method stays constant. What changes is the commercial shape, chosen to suit the certainty you have about scope."
              align="center"
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Fixed scope",
                text: "Defined deliverables, fixed price and a fixed date — the right model when requirements are genuinely stable.",
              },
              {
                title: "Time & materials",
                text: "A dedicated team against an agreed monthly budget, with priorities re-ranked every cycle.",
              },
              {
                title: "Managed retainer",
                text: "Ongoing engineering and support capacity for clients who need the platform looked after continuously.",
              },
            ].map((model) => (
              <StaggerItem key={model.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.055]">
                  <h3 className="font-display text-[17px] font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {model.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand
        title="Not sure which service you need?"
        description="Send us the problem rather than the solution. We will tell you what we would build, what we would avoid, and what it would take."
      />
    </>
  );
}
