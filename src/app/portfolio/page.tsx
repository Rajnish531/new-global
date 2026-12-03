import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { projectKindMeta } from "@/data/projects";
import { getProjects } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
  accentStyles,
} from "@/components/site/primitives";
import { JsonLd, itemListLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Our portfolio, clearly labelled: client projects, our own internal products, and concept demonstrations built to show our approach and interface standards.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const projects = await getProjects();
  return (
    <>
      <JsonLd
        data={
          [
          itemListLd(
          projects.map((project) => ({
            name: project.name,
            url: `/portfolio/${project.slug}`,
          })),
          "Global Infosoft portfolio"
        ),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Portfolio" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Portfolio"
        title="Every entry is labelled for exactly what it is"
        description="We separate our work into three categories and say so on every entry: work delivered for clients, products we build and run ourselves, and concept demonstrations built on sample data. Nothing is dressed up as a client result."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <div className="flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-cloud p-6">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                <Info className="h-5 w-5" />
              </span>
              <p className="text-[13.5px] leading-relaxed text-brand-slate">
                <span className="font-semibold text-ink">
                  How to read this portfolio.
                </span>{" "}
                Client projects are published with written permission. Internal
                products are our own tooling. Concept demonstrations are
                illustrative showcases built with sample data to demonstrate our
                design and engineering standards — no customer, engagement or
                performance figure is represented by them.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {(Object.keys(projectKindMeta) as (keyof typeof projectKindMeta)[]).map(
              (kind, i) => (
                <Reveal key={kind} delay={i * 0.06}>
                  <div className="h-full rounded-2xl border border-brand-line p-6">
                    <span className="inline-flex rounded-full bg-ink px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white">
                      {projectKindMeta[kind].badge}
                    </span>
                    <p className="mt-3.5 font-display text-[15px] font-bold text-ink">
                      {projectKindMeta[kind].label}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-brand-slate">
                      {projectKindMeta[kind].description}
                    </p>
                    <p className="mt-4 text-[12.5px] font-semibold text-brand-blue">
                      {projects.filter((project) => project.kind === kind).length}{" "}
                      {projects.filter((project) => project.kind === kind).length === 1
                        ? "entry"
                        : "entries"}
                    </p>
                  </div>
                </Reveal>
              ),
            )}
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {projects.map((project, i) => {
              const accent = accentStyles[project.accent];
              return (
                <Reveal key={project.slug} delay={(i % 2) * 0.08}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-brand-line bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_38px_76px_-46px_rgba(8,11,16,0.55)]"
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        width={1400}
                        height={900}
                        className="h-[280px] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-70" />
                      <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-ink/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                        {project.kindLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${accent.text}`}
                        >
                          {project.sector}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-[22px] font-extrabold leading-tight text-ink transition-colors group-hover:text-brand-blue">
                        {project.name}
                      </h2>
                      <p className="gi-text-pretty mt-3 flex-1 text-[14px] leading-relaxed text-brand-slate">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.scope.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-brand-line bg-brand-cloud px-2.5 py-1 text-[11.5px] font-medium text-ink/70"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors group-hover:text-brand-blue">
                        Open showcase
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

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="What the showcases demonstrate"
              title="The same discipline in every project"
              description="Different sectors, but the working method behind them is identical."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Process first",
                text: "Every concept begins with the workflow, not the interface.",
              },
              {
                title: "Integration aware",
                text: "Each showcase assumes the system lives alongside existing tools.",
              },
              {
                title: "Mobile capable",
                text: "Layouts are designed for the phone a field team actually uses.",
              },
              {
                title: "Measurable",
                text: "Outcomes are defined before build, so success is verifiable.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-brand-line bg-white p-6">
                  <h3 className="font-display text-[16px] font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-brand-slate">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Your project deserves something real"
        description="These are showcases of how we work. What we would build for you would be scoped around your operation, your data and the decisions you need to make with it."
      />
    </>
  );
}
