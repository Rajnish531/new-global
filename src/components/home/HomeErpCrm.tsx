import Link from "next/link";
import { ArrowUpRight, Boxes, Users } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

const panels = [
  {
    icon: Boxes,
    label: "ERP",
    title: "One operational backbone",
    text: "Finance, procurement, inventory, warehouse, production and reporting on a single data model — so the numbers in finance match the reality on the shop floor.",
    points: [
      "Multi-branch, multi-currency and multi-entity support",
      "Live stock valuation, replenishment and cycle counting",
      "Ledger, tax, bank reconciliation and period close",
      "Role-based dashboards by department",
    ],
    href: "/services/erp-development",
    tone: "teal" as const,
  },
  {
    icon: Users,
    label: "CRM",
    title: "Every lead, followed through",
    text: "Enquiries captured the second they arrive, routed to the right owner, and moved through a pipeline that reflects how you actually sell — with quoting that takes minutes.",
    points: [
      "Omnichannel capture with full source attribution",
      "Pipeline stages, automation and exit criteria",
      "Branded quoting, approvals and e-signature",
      "Forecast, conversion and rep performance reporting",
    ],
    href: "/services/crm-development",
    tone: "magenta" as const,
  },
];

export function HomeErpCrm() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
      <div className="absolute inset-0 gi-grid-lines opacity-70" />
      <div
        className="pointer-events-none absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #079B9D 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #E72D91 0%, transparent 70%)",
        }}
      />

      <div className="gi-container relative">
        <Reveal>
          <SectionHeading
            eyebrow="ERP &amp; CRM solutions"
            title="Systems that talk to each other, and to your business"
            description="An ERP that knows what your CRM promised, and a CRM that knows what your ERP can fulfil. Designed together, they remove the gap between a sale and its delivery."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {panels.map((panel, i) => (
            <Reveal key={panel.label} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-400 hover:border-white/25 hover:bg-white/[0.055] lg:p-10">
                <span
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-70 ${
                    panel.tone === "teal"
                      ? "via-brand-teal"
                      : "via-brand-magenta"
                  }`}
                />
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                    panel.tone === "teal"
                      ? "bg-brand-teal/12 text-brand-cyan"
                      : "bg-brand-magenta/12 text-brand-magenta"
                  }`}
                >
                  <panel.icon className="h-5 w-5" />
                </span>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  {panel.label}
                </p>
                <h3 className="mt-2 font-display text-[24px] font-extrabold leading-tight text-white sm:text-[28px]">
                  {panel.title}
                </h3>
                <p className="gi-text-pretty mt-4 text-[15px] leading-relaxed text-white/58">
                  {panel.text}
                </p>
                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                  {panel.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[13.5px] leading-snug text-white/62"
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          panel.tone === "teal" ? "bg-brand-cyan" : "bg-brand-magenta"
                        }`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={panel.href}
                  className="mt-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-white transition-colors hover:text-brand-cyan"
                >
                  Explore {panel.label} development
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
