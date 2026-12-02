import { Code2, Cpu, Database, Gauge, ShieldCheck, Smartphone } from "lucide-react";
import { engagementModels, techGroups } from "@/data/technologies";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import { JsonLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technologies",
  description:
    "The development stack used by Global Infosoft across frontend, backend, data, cloud, quality and mobile — chosen for maintainability.",
  path: "/technologies",
});

const principles = [
  {
    icon: Code2,
    title: "Standards over novelty",
    text: "We pick technology that a broad pool of engineers can maintain, not whatever is trending this quarter.",
  },
  {
    icon: Database,
    title: "Relational where it matters",
    text: "Money, stock and customer records belong in a proper relational model. Flexible documents are used only where the shape is genuinely unknown.",
  },
  {
    icon: Cpu,
    title: "Boring infrastructure",
    text: "Infrastructure should be uninteresting to operate. If a deployment needs a person to hold the process together, it is not finished.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    text: "Least privilege, encrypted secrets, dependency scanning and audit logging are applied from the first commit.",
  },
  {
    icon: Smartphone,
    title: "Mobile parity",
    text: "Where teams work away from a desk, the mobile experience is designed as a primary surface, not a squeezed-down desktop.",
  },
  {
    icon: Gauge,
    title: "Measured performance",
    text: "Performance budgets and real-user monitoring are part of the definition of done, not a later optimisation sprint.",
  },
];

export default function TechnologiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Technologies" },
          ])}
      />
      <PageHero
        eyebrow="Technologies"
        title="A stack chosen for the years after launch"
        description="The technology we use is a means, not an identity. These are the tools we reach for because they are well supported, well understood and genuinely maintainable — and because they let us focus our effort on your business logic."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Technologies" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Our principles"
              title="Six rules we apply before a single dependency is added"
              description="Every technology decision is measured against these, which is why our projects tend to survive their first year without drama."
            />
          </Reveal>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <StaggerItem key={p.title}>
                <div className="h-full rounded-2xl border border-brand-line bg-brand-cloud/50 p-7 transition-colors duration-300 hover:border-brand-blue/25 hover:bg-white">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-brand-cyan">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[16.5px] font-bold text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                    {p.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div
          className="pointer-events-none absolute left-0 top-1/4 h-[380px] w-[480px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
          }}
        />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="Development stack"
              title="The tools behind every engagement"
              description="Grouped by discipline. We will recommend a subset that fits your constraints rather than deploying the whole catalogue."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {techGroups.map((group, i) => (
              <Reveal key={group.title} delay={(i % 3) * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-400 hover:border-white/22 hover:bg-white/[0.055]">
                  <h3 className="font-display text-[17px] font-bold text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/45">
                    {group.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-2.5 last:border-0"
                      >
                        <span className="text-[13.5px] font-semibold text-white/85">
                          {item.name}
                        </span>
                        <span className="text-[11.5px] text-white/35">{item.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Engagement models"
              title="Three commercial shapes, one way of working"
              description="Pick the model that matches how certain you are about the scope. We are happy to change model mid-project if the situation changes."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {engagementModels.map((model, i) => (
              <Reveal key={model.title} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-8 transition-shadow duration-300 hover:shadow-[0_28px_60px_-42px_rgba(8,11,16,0.5)]">
                  <h3 className="font-display text-[19px] font-extrabold text-ink">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-brand-slate">
                    {model.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-brand-line pt-6">
                    {model.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-[13.5px] leading-snug text-ink/75"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Want a recommendation for your stack?"
        description="Tell us about your team, your hosting and your existing systems. We will tell you what we would use — and what we would deliberately avoid."
      />
    </>
  );
}
