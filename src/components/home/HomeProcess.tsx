import { processSteps } from "@/data/company";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

export function HomeProcess({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div className="absolute inset-0 gi-grid-lines opacity-60" />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
        }}
      />

      <div className="gi-container relative">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow ?? "Our development process"}
            title={title ?? "A delivery method built for visibility and control"}
            description={
              description ??
              "Six phases, each with defined outputs and a clear client checkpoint. You always know what is happening, what it is producing and what decision is needed from you."
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={(i % 3) * 0.07}>
              <div className="group relative h-full bg-ink p-7 transition-colors duration-400 hover:bg-navy-soft">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[34px] font-extrabold leading-none text-white/10 transition-colors duration-400 group-hover:text-brand-cyan/30">
                    {step.number}
                  </span>
                  <span className="rounded-full border border-white/12 px-3 py-1 text-[11px] font-medium text-white/45">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[18px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/50">
                  {step.description}
                </p>
                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                  {step.outputs.map((output) => (
                    <li
                      key={output}
                      className="flex items-center gap-2 text-[12.5px] text-white/40"
                    >
                      <span className="h-1 w-1 rounded-full bg-brand-cyan" />
                      {output}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
