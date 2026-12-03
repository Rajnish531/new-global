import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";
import { differentiators } from "@/data/company";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

export function HomeWhy({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="gi-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow tone="light">{eyebrow ?? "Why choose Global Infosoft"}</Eyebrow>
            <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-ink sm:text-[38px] lg:text-[42px]">
              {title ?? "The difference is how we work, not just what we build"}
            </h2>
            <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-brand-slate">
              {description ??
                "Anyone can produce a functional screen. The difference shows up in the decisions you never see: how scope is handled, how code is reviewed, what happens on launch night."}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-[20px]">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                alt="Two professionals reviewing a project plan together"
                width={1200}
                height={800}
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-brand-line bg-brand-line sm:grid-cols-2">
          {differentiators.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.06}>
              <div className="h-full bg-white p-7 transition-colors duration-300 hover:bg-brand-cloud/70">
                <span className="font-display text-[12px] font-extrabold tracking-[0.12em] text-brand-blue/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-[16.5px] font-bold leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
