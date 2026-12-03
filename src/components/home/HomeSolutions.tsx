import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Check,
  Code2,
  GitBranch,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

const solutions = [
  {
    icon: Code2,
    label: "Custom software",
    title: "Systems shaped around your process",
    text: "When spreadsheets, inboxes and legacy tools are the real operating system of a company, every hour spent reconciling them is a tax. We build the systems that replace that work — designed around your processes, integrated with what you already run, and delivered in cycles you can see.",
    points: [
      "Modular architecture so new channels can be added without a rebuild",
      "Documented API layer so existing tools keep working",
      "Code review, automated testing and dependency scanning in the pipeline",
    ],
    href: "/services/custom-software-development",
  },
  {
    icon: Boxes,
    label: "ERP",
    title: "One operational backbone",
    text: "Finance, procurement, inventory, warehouse, production and reporting on a single data model — so the numbers in finance match the reality on the shop floor.",
    points: [
      "Multi-branch, multi-currency and multi-entity support",
      "Live stock valuation, replenishment and cycle counting",
      "Ledger, tax, bank reconciliation and period close",
    ],
    href: "/services/erp-development",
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
    ],
    href: "/services/crm-development",
  },
  {
    icon: ShoppingBag,
    label: "Web and e-commerce",
    title: "A website that carries your reputation",
    text: "For most international businesses the website is the first impression — often the only one. We build sites that look credible, load instantly, work on a phone, and stay easy to keep current.",
    points: [
      "Mobile-first layouts verified at 360px and 390px",
      "Optimised media and disciplined JavaScript for Core Web Vitals",
      "Semantic structure and structured data from day one",
    ],
    href: "/services/website-development",
  },
];

const outcomes = [
  "Manual, error-prone handoffs replaced by governed workflows",
  "One live view of stock, revenue and pipeline",
  "Reports that arrive on schedule and match the ledger",
  "Systems that keep running when the person who built them leaves",
];

export function HomeSolutions({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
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
            eyebrow={eyebrow ?? "Business solutions"}
            title={title ?? "The systems behind a business that runs itself"}
            description={
              description ??
              "Four kinds of business, four different starting points — but the same discipline underneath: understand the process, design around it, and hand over something your team can actually run."
            }
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {solutions.map((solution, i) => (
            <Reveal key={solution.label} delay={(i % 2) * 0.08}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-400 hover:border-white/25 hover:bg-white/[0.055] lg:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] text-brand-cyan">
                  <solution.icon className="h-5 w-5" />
                </span>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  {solution.label}
                </p>
                <h3 className="mt-2 font-display text-[24px] font-extrabold leading-tight text-white sm:text-[28px]">
                  {solution.title}
                </h3>
                <p className="gi-text-pretty mt-4 text-[15px] leading-relaxed text-white/58">
                  {solution.text}
                </p>
                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                  {solution.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[13.5px] leading-snug text-white/62"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={solution.href}
                  className="mt-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-white transition-colors hover:text-brand-cyan"
                >
                  Explore {solution.label.toLowerCase()}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-center rounded-[22px] border border-white/10 bg-white/[0.03] p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/12 text-brand-cyan">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="font-display text-[17px] font-bold text-white">
                  What changes in practice
                </h3>
              </div>
              <ul className="mt-6 space-y-3">
                {outcomes.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-snug text-white/70">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-lime/20">
                      <Check className="h-3 w-3 text-brand-teal" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <GitBranch className="h-4 w-4 text-brand-cyan" />
                <p className="text-[13px] leading-relaxed text-white/45">
                  Integration-first. Your existing accounting, CRM, marketplace
                  and payment systems keep working, connected through
                  documented APIs rather than fragile point-to-point scripts.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-[22px] border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80"
                alt="Developer workstation showing a business application interface"
                width={1400}
                height={933}
                className="h-full min-h-[300px] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
