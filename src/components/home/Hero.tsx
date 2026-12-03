import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { LogoMark } from "@/components/site/Logo";
import { Eyebrow } from "@/components/site/primitives";

const bars = [38, 62, 48, 80, 58, 92, 70];

export function Hero({
  headline,
  subcopy,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  headline?: string;
  subcopy?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
} = {}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0 gi-grid-lines opacity-80" />
      <div
        className="pointer-events-none absolute -left-48 -top-40 h-[640px] w-[640px] rounded-full opacity-40 blur-[140px]"
        style={{
          background: "radial-gradient(circle, #087CEB 0%, transparent 68%)",
        }}
      />
      <div
        className="pointer-events-none absolute -right-48 top-24 h-[560px] w-[560px] rounded-full opacity-30 blur-[140px]"
        style={{
          background: "radial-gradient(circle, #E72D91 0%, transparent 68%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-[-10%] left-1/3 h-[420px] w-[620px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
        }}
      />

      <div className="gi-container relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <div className="max-w-[620px]">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-4 backdrop-blur-sm">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-cyan">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="text-[12.5px] font-medium text-white/70">
              Software engineering for ambitious companies worldwide
            </span>
          </div>

          <h1 className="gi-text-balance mt-7 font-display text-[36px] font-extrabold leading-[1.06] text-white sm:text-[50px] lg:text-[60px]">
            {headline ?? (
              <>
                Software That Fits{" "}
                <span className="relative whitespace-nowrap">
                  <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-magenta bg-clip-text text-transparent">
                    the Way Your
                  </span>{" "}
                </span>
                Business Works.
              </>
            )}
          </h1>

          <p className="gi-text-pretty mt-6 max-w-xl text-[16px] leading-relaxed text-white/62 sm:text-[17.5px]">
            {subcopy ??
              "We build websites, business software and digital solutions that help companies manage their work more effectively. Whether you need a professional website, a custom ERP system, a CRM platform or a complete business application, we work with you to find the right solution."}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={primaryHref ?? "/contact"}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-7 py-4 text-[15px] font-semibold text-white shadow-[0_18px_45px_-18px_rgba(8,124,235,1)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_55px_-18px_rgba(8,200,212,0.95)]"
            >
              {primaryLabel ?? "Discuss Your Project"}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href={secondaryHref ?? "/portfolio"}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-7 py-4 text-[15px] font-semibold text-white/85 backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/[0.07] hover:text-white"
            >
              {secondaryLabel ?? "View Our Work"}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-white/45">
            <Link
              href="/services"
              className="underline-offset-4 transition-colors hover:text-brand-cyan hover:underline"
            >
              Browse all ten services
            </Link>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <Link
              href="/contact#consultation"
              className="underline-offset-4 transition-colors hover:text-brand-cyan hover:underline"
            >
              Book a free consultation
            </Link>
          </div>

          <div className="mt-11 flex items-center gap-4 border-t border-white/10 pt-7">
            <LogoMark className="h-12 w-12" />
            <div>
              <p className="font-display text-[14px] font-bold text-white">
                {site.name}
              </p>
              <p className="mt-0.5 text-[12.5px] text-white/45">
                Web · Software · ERP · CRM · Mobile · Cloud
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[22px] border border-white/12 bg-navy/70 p-2.5 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.95)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[16px] bg-[#0b1018]">
              <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 rounded-md bg-white/[0.06] px-3 py-1 text-[11px] text-white/40">
                  app.globalinfosofts.com
                </span>
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-[132px_1fr]">
                <div className="space-y-2.5">
                  {[
                    "Overview",
                    "Orders",
                    "Inventory",
                    "Customers",
                    "Reports",
                  ].map((item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 text-[11.5px] font-medium ${
                        i === 0
                          ? "bg-brand-blue/15 text-brand-cyan"
                          : "text-white/35"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                  <div className="rounded-lg border border-dashed border-white/12 p-3 text-[11px] leading-snug text-white/35">
                    Live stock, revenue and pipeline in one place.
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: "Revenue", value: "$1.28M", tone: "text-brand-cyan" },
                      { label: "Orders", value: "3,412", tone: "text-white" },
                      { label: "Open tasks", value: "148", tone: "text-brand-lime" },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                      >
                        <p className="text-[10.5px] uppercase tracking-[0.12em] text-white/35">
                          {m.label}
                        </p>
                        <p className={`mt-1.5 font-display text-[16px] font-bold ${m.tone}`}>
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[11.5px] font-semibold text-white/70">
                        Performance overview
                      </p>
                      <span className="rounded-md bg-brand-teal/15 px-2 py-1 text-[10px] font-semibold text-brand-teal">
                        Last 7 months
                      </span>
                    </div>
                    <div className="mt-4 flex h-28 items-end gap-2">
                      {bars.map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-brand-blue/40 to-brand-cyan/80"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[10.5px] text-white/30">
                      <span>Illustrative interface preview</span>
                      <span className="text-brand-cyan/70">Sample data</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                      <p className="text-[10.5px] uppercase tracking-[0.12em] text-white/35">
                        Fulfilled today
                      </p>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-brand-teal to-brand-cyan" />
                      </div>
                      <p className="mt-2 text-[11px] text-white/45">72% of target</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                      <p className="text-[10.5px] uppercase tracking-[0.12em] text-white/35">
                        Automation
                      </p>
                      <p className="mt-1.5 font-display text-[18px] font-bold text-brand-magenta">
                        94%
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/45">of routine steps</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-3 -top-5 hidden items-center gap-2 rounded-full border border-white/12 bg-navy/90 px-3.5 py-2 text-[11.5px] font-medium text-white/70 shadow-xl backdrop-blur-md sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
            Systems running 24/7
          </div>
        </div>
      </div>
    </section>
  );
}
