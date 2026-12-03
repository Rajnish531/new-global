import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading, PrimaryLink } from "@/components/site/primitives";

const pillars = [
  {
    title: "Built around your business",
    text: "We start with how your operation really works, then design the system around it — not the other way round.",
  },
  {
    title: "The people you meet do the work",
    text: "The team on your project stays on it, so the context that makes a system work is not lost between phases.",
  },
  {
    title: "Measured in business outcomes",
    text: "Cycle time, error rate, revenue per booking, stock accuracy — the metrics that decide whether the work paid off.",
  },
];

export function HomeAbout({ title, body }: { title?: string; body?: string } = {}) {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-brand-line" />
      <div className="gi-container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="relative overflow-hidden rounded-[20px]">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                alt="Global Infosoft engineering team collaborating in a studio"
                width={1400}
                height={933}
                className="h-[380px] w-full object-cover sm:h-[460px]"
              />
            </div>
            <div className="absolute -bottom-8 -right-2 w-[230px] rounded-2xl border border-brand-line bg-white p-5 shadow-[0_24px_60px_-30px_rgba(8,11,16,0.55)] sm:right-6">
              <p className="font-display text-[13px] font-bold text-ink">
                Client partnership
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-slate">
                Long-term engineering and support relationships, not one-off
                handovers.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[11.5px] font-semibold text-brand-blue">
                <Check className="h-3.5 w-3.5" />
                NDA on request &amp; documented processes
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow tone="light">About Global Infosoft</Eyebrow>
            <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-ink sm:text-[38px] lg:text-[42px]">
              {title ??
                "A technology partner built for how modern companies actually work"}
            </h2>
            <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-brand-slate">
              {body ??
                "Global Infosoft is an international software development and IT solutions company. We partner with hotels, retailers, travel businesses, enterprises and growing teams to design, build and run the systems their operations depend on."}
            </p>
            <p className="gi-text-pretty mt-4 text-[16px] leading-relaxed text-brand-slate">
              Our work spans corporate websites, custom applications, ERP and CRM
              platforms, cloud infrastructure and ongoing technical support. Every
              engagement is led by engineers who have delivered systems under
              real operational pressure — and who treat documentation, security
              and handover as part of the product.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                value: "Fixed scope",
                label:
                  "Written proposals with a clear scope and price before any build starts.",
              },
              {
                value: "Documented",
                label:
                  "Briefs, architecture notes, runbooks and training prepared as we go.",
              },
              {
                value: "Handed over",
                label:
                  "Source code, credentials and documentation transfer to you on delivery.",
              },
            ].map((item, i) => (
              <Reveal key={item.value} delay={i * 0.06}>
                <p className="font-display text-[22px] font-extrabold text-ink">
                  {item.value}
                </p>
                <p className="mt-1 text-[13px] leading-snug text-brand-slate">
                  {item.label}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 space-y-5 border-t border-brand-line pt-8">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue/10">
                    <Check className="h-3.5 w-3.5 text-brand-blue" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-ink">
                      {pillar.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-relaxed text-brand-slate">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10">
              <PrimaryLink href="/about">More about our company</PrimaryLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
