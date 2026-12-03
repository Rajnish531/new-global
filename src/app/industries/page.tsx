import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getIndustries } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
  accentStyles,
} from "@/components/site/primitives";
import { JsonLd, itemListLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "Technology for hotels and resorts, travel agencies, retail and e-commerce, startups, SMEs, enterprises and professional service providers.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const industries = await getIndustries();
  return (
    <>
      <JsonLd
        data={
          [
          itemListLd(
          industries.map((industry) => ({
            name: industry.name,
            url: `/industries/${industry.slug}`,
          })),
          "Industries served by Global Infosoft"
        ),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Industries" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Industries"
        title="Technology shaped around how your sector actually works"
        description="Industry experience is not about reusing an old solution. It is about arriving with the right questions, understanding which detail breaks a system in your sector, and knowing what good looks like in your world."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <div className="grid gap-6 md:grid-cols-2">
            {industries.map((industry, i) => {
              const accent = accentStyles[industry.accent];
              return (
                <Reveal key={industry.slug} delay={(i % 2) * 0.07}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-brand-line transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_30px_64px_-44px_rgba(8,11,16,0.5)]"
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={industry.image}
                        alt={industry.name}
                        width={1200}
                        height={800}
                        className="h-[230px] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${accent.text}`}
                        >
                          {industry.navLabel}
                        </span>
                        <h2 className="mt-2 font-display text-[21px] font-extrabold text-white">
                          {industry.name}
                        </h2>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col bg-white p-6">
                      <p className="flex-1 text-[14px] leading-relaxed text-brand-slate">
                        {industry.short}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors group-hover:text-brand-blue">
                        Explore this sector
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="Common ground"
              title="Whatever your sector, these are the outcomes we chase"
              description="Every engagement ends up being measured against the same handful of business results."
              align="center"
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Fewer manual steps",
                text: "Routine work handled by the system, not by people copying data between screens.",
              },
              {
                title: "One source of truth",
                text: "A single record per customer, order or room that every team works from.",
              },
              {
                title: "Faster decisions",
                text: "Reporting that arrives when it is needed, with figures that match the ledger.",
              },
              {
                title: "Confident growth",
                text: "Capacity and process that hold up when volume increases next quarter.",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="font-display text-[16px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {item.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTABand
        title="Working in your sector?"
        description="Tell us about the operation and we will bring the relevant experience to the first conversation — including the parts that are usually harder than they look."
      />
    </>
  );
}
