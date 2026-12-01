import Image from "next/image";
import { Check, Layers, GitBranch, ShieldCheck } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading, PrimaryLink } from "@/components/site/primitives";

const capabilities = [
  {
    icon: Layers,
    title: "Modular architecture",
    text: "Components are separated so new features, channels and business units can be added without a rebuild.",
  },
  {
    icon: GitBranch,
    title: "Clean integration layer",
    text: "Your existing tools keep working, connected through documented APIs rather than fragile point-to-point scripts.",
  },
  {
    icon: ShieldCheck,
    title: "Security and quality built in",
    text: "Code review, automated testing, dependency scanning and least-privilege access are part of the pipeline, not a final checklist.",
  },
];

const outcomes = [
  "Manual, error-prone handoffs replaced by governed workflows",
  "One live view of stock, revenue and pipeline",
  "Reports that arrive on schedule and match the ledger",
  "Systems that keep running when the person who built them leaves",
];

export function HomeSoftware() {
  return (
    <section className="relative overflow-hidden bg-brand-cloud py-20 lg:py-28">
      <div className="gi-container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow tone="light">Software development solutions</Eyebrow>
            <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-ink sm:text-[38px] lg:text-[42px]">
              Business software that removes the work you hate doing
            </h2>
            <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-brand-slate">
              When spreadsheets, inboxes and legacy tools are the real operating
              system of a company, every hour spent reconciling them is a tax.
              We build the systems that replace that work — designed around your
              processes, integrated with what you already run, and delivered in
              two-week cycles you can see.
            </p>
          </Reveal>

          <Stagger className="mt-10 space-y-6">
            {capabilities.map((c) => (
              <StaggerItem key={c.title}>
                <div className="flex gap-4 rounded-2xl border border-brand-line bg-white p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-bold text-ink">
                      {c.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-relaxed text-brand-slate">
                      {c.text}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal>
            <div className="mt-10">
              <PrimaryLink href="/services/custom-software-development">
                Explore custom software
              </PrimaryLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative">
            <div className="overflow-hidden rounded-[20px]">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80"
                alt="Developer workstation with enterprise software interface on screen"
                width={1400}
                height={933}
                className="h-[340px] w-full object-cover sm:h-[480px]"
              />
            </div>

            <div className="relative -mt-20 ml-4 mr-4 rounded-2xl border border-brand-line bg-white/95 p-6 shadow-[0_30px_70px_-40px_rgba(8,11,16,0.6)] backdrop-blur-sm sm:ml-8 sm:mr-0 sm:max-w-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                What changes
              </p>
              <ul className="mt-4 space-y-3">
                {outcomes.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-snug text-ink">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-lime/20">
                      <Check className="h-3 w-3 text-brand-teal" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
