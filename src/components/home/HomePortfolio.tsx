import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { getProjects } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

export async function HomePortfolio({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  const projects = await getProjects();
  const [first, ...rest] = projects;
  if (!first) return null;

  return (
    <section className="relative overflow-hidden bg-brand-cloud py-20 lg:py-28">
      <div className="gi-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow={eyebrow ?? "Selected work"}
              title={title ?? "Every entry is labelled for exactly what it is"}
              description={
                description ??
                "Client projects published with permission, our own internal products, and concept demonstrations built on sample data to show how we design and build. Nothing is dressed up as a client result."
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-brand-blue"
            >
              View full portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Link
              href={`/portfolio/${first.slug}`}
              className="group block overflow-hidden rounded-[22px] border border-brand-line bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-44px_rgba(8,11,16,0.5)]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={first.image}
                  alt={first.imageAlt}
                  width={1400}
                  height={900}
                  className="h-[300px] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] sm:h-[340px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-ink/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 backdrop-blur-sm">
                  {first.kindLabel}
                </span>
              </div>
              <div className="p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                  {first.sector}
                </p>
                <h3 className="mt-2.5 font-display text-[22px] font-extrabold text-ink transition-colors group-hover:text-brand-blue">
                  {first.name}
                </h3>
                <p className="gi-text-pretty mt-3 text-[14px] leading-relaxed text-brand-slate">
                  {first.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors group-hover:text-brand-blue">
                  View project
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Stagger className="grid gap-6">
            {rest.map((project) => (
              <StaggerItem key={project.slug}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group flex h-full gap-5 overflow-hidden rounded-[20px] border border-brand-line bg-white p-5 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(8,11,16,0.45)]"
                >
                  <div className="relative hidden w-[150px] shrink-0 overflow-hidden rounded-xl sm:block">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                      {project.sector}
                    </p>
                    <span className="mt-1.5 self-start rounded-full bg-brand-cloud px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-brand-slate">
                      {project.kindLabel}
                    </span>
                    <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-blue">
                      {project.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-brand-slate">
                      {project.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-slate transition-colors group-hover:text-brand-blue">
                      View project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
            <StaggerItem>
              <div className="flex items-start gap-4 rounded-[20px] border border-dashed border-brand-blue/35 bg-brand-blue/[0.04] p-5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <Layers className="h-5 w-5" />
                </span>
                <p className="text-[13px] leading-relaxed text-brand-slate">
                  Portfolio entries are labelled individually as client work, our
                  own internal products, or concept demonstrations built on
                  sample data. Nothing on this page is presented as a client
                  result unless it is one.
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
