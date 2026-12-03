import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getIndustries } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

export async function HomeIndustries({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  const industries = await getIndustries();

  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div className="absolute inset-0 gi-grid-lines opacity-60" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #E72D91 0%, transparent 70%)",
        }}
      />

      <div className="gi-container relative">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow ?? "Industries we serve"}
            title={title ?? "Sector knowledge that shortens every project"}
            description={
              description ??
              "We have worked inside hospitality, retail, travel, professional services and enterprise operations. That familiarity shows up in the details — the workflows we assume, the edge cases we raise, the questions we ask in week one."
            }
            align="center"
          />
        </Reveal>

        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <StaggerItem key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col justify-between bg-ink p-6 transition-colors duration-400 hover:bg-navy-soft"
              >
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-cyan/70">
                    {industry.navLabel}
                  </p>
                  <h3 className="mt-3 font-display text-[16.5px] font-bold leading-snug text-white">
                    {industry.name}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-white/45">
                    {industry.short}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/35 transition-colors group-hover:text-brand-cyan">
                  Sector detail
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </StaggerItem>
          ))}
          <StaggerItem>
            <div className="flex h-full flex-col justify-center bg-gradient-to-br from-brand-blue/15 via-navy-soft to-ink p-6">
              <p className="font-display text-[16px] font-bold leading-snug text-white">
                Another sector entirely?
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/50">
                Our methods transfer. We will bring the same discovery, design
                and engineering discipline to your operation.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-cyan"
              >
                Talk to us
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
