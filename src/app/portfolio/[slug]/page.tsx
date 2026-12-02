import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Layers, ShieldAlert } from "lucide-react";
import { getProject, projects } from "@/data/projects";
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
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    image: project.image,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const accent = accentStyles[project.accent];
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: project.name },
  ];

  const mockScreens = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd(breadcrumbs),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.name,
            description: project.summary,
            url: absoluteUrl(`/portfolio/${project.slug}`),
            image: project.image,
            creator: {
              "@type": "Organization",
              name: "Global Infosoft",
              url: absoluteUrl("/"),
            },
            about: project.sector,
            keywords: project.stack.join(", "),
            creativeWorkStatus: "Illustrative concept",
          },
        ]}
      />
      <PageHero
        eyebrow={`${project.sector} — concept project`}
        title={project.name}
        description={project.summary}
        image={project.image}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <PrimaryLink href="/contact">Discuss a similar project</PrimaryLink>
          <GhostLink href="/portfolio">Back to portfolio</GhostLink>
        </div>
      </PageHero>

      <section className="bg-white py-16 lg:py-20">
        <div className="gi-container">
          <Reveal>
            <div className="flex flex-col gap-4 rounded-2xl border border-brand-magenta/30 bg-brand-magenta/[0.05] p-6 sm:flex-row sm:items-start">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-magenta/12 text-brand-magenta">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <p className="text-[13.5px] leading-relaxed text-brand-slate">
                <span className="font-semibold text-ink">
                  Illustrative concept project.
                </span>{" "}
                {project.disclaimer}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="space-y-10">
              <Reveal>
                <h2 className="font-display text-[22px] font-extrabold text-ink sm:text-[26px]">
                  The challenge
                </h2>
                <p className="gi-text-pretty mt-4 text-[15.5px] leading-relaxed text-brand-slate">
                  {project.challenge}
                </p>
              </Reveal>
              <Reveal>
                <h2 className="font-display text-[22px] font-extrabold text-ink sm:text-[26px]">
                  The solution
                </h2>
                <p className="gi-text-pretty mt-4 text-[15.5px] leading-relaxed text-brand-slate">
                  {project.solution}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-brand-line bg-brand-cloud p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                  Scope of work
                </p>
                <ul className="mt-5 space-y-2.5">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink/80"
                    >
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.bg}`} />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-brand-line pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                  Reference stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-brand-line bg-white px-2.5 py-1.5 text-[12px] font-medium text-ink/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="Approach"
              title="How this concept was structured"
              description="The delivery sequence we would follow for a comparable engagement."
            />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] md:grid-cols-2">
            {project.approach.map((step, i) => (
              <Reveal key={step.title} delay={(i % 2) * 0.07}>
                <div className="h-full bg-navy p-7 transition-colors duration-400 hover:bg-navy-soft">
                  <span
                    className={`font-display text-[12px] font-extrabold tracking-[0.14em] ${accent.text}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/12 text-brand-cyan">
                  <Layers className="h-5 w-5" />
                </span>
                <h3 className="font-display text-[17px] font-bold text-white">
                  Modules in scope
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.modules.map((module) => (
                  <span
                    key={module}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[12.5px] font-medium text-white/70"
                  >
                    {module}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Interface direction"
              title="How the concept looks in practice"
              description="Representative screens showing the visual language and information density we design to."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {mockScreens.map((screen, i) => (
              <Reveal key={screen} delay={i * 0.07}>
                <div className="overflow-hidden rounded-2xl border border-brand-line bg-white">
                  <Image
                    src={screen}
                    alt={`${project.name} interface concept screen ${i + 1}`}
                    width={1200}
                    height={800}
                    className="h-[220px] w-full object-cover sm:h-[250px]"
                  />
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <span className="text-[12.5px] font-medium text-ink/70">
                      Concept screen {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] text-brand-slate">Sample data</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 rounded-2xl border border-brand-line bg-white p-7">
              <h3 className="font-display text-[16.5px] font-bold text-ink">
                Outcome
              </h3>
              <p className="gi-text-pretty mt-3 text-[14.5px] leading-relaxed text-brand-slate">
                {project.outcome}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="gi-container flex flex-col items-center justify-between gap-5 sm:flex-row">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-brand-blue"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All portfolio projects
          </Link>
          <Link
            href={`/portfolio/${next.slug}`}
            className="group inline-flex items-center gap-3 text-right"
          >
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                Next concept
              </span>
              <span className="mt-1 block font-display text-[16px] font-bold text-ink transition-colors group-hover:text-brand-blue">
                {next.name}
              </span>
            </span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink transition-colors group-hover:border-brand-blue group-hover:text-brand-blue">
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <CTABand
        title="Let's build the real version"
        description="This concept shows our approach. Your project would be scoped around your operation, your data and the outcomes you need to report on."
      />
    </>
  );
}
