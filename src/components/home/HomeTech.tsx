import { techGroups } from "@/data/technologies";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading, PrimaryLink } from "@/components/site/primitives";

export function HomeTech({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
      <div className="absolute inset-0 gi-grid-lines opacity-70" />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[380px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #087CEB 0%, transparent 70%)",
        }}
      />

      <div className="gi-container relative">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow ?? "Technologies &amp; stack"}
            title={title ?? "Chosen for maintainability, not fashion"}
            description={
              description ??
              "We use well-supported, widely understood technology. The goal is a system your team — or any competent team — can still maintain in five years, not a showcase of novelty."
            }
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-400 hover:border-white/22 hover:bg-white/[0.055]">
                <h3 className="font-display text-[17px] font-bold text-white">
                  {group.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/45">
                  {group.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 transition-colors hover:border-brand-cyan/40 hover:bg-brand-cyan/10"
                    >
                      <span className="block text-[13px] font-semibold text-white/85">
                        {item.name}
                      </span>
                      <span className="block text-[11px] text-white/35">
                        {item.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-[14px] text-white/50">
              Every stack starts with your constraints — team skills, hosting
              rules, integration needs and budget.
            </p>
            <PrimaryLink href="/technologies">Explore our technologies</PrimaryLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
