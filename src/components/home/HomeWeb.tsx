import Image from "next/image";
import { Check, Gauge, Search, ShoppingBag, Smartphone } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading, PrimaryLink } from "@/components/site/primitives";

const pillars = [
  {
    icon: Smartphone,
    title: "Mobile-first by construction",
    text: "Every layout is designed at 360px first, because most traffic arrives on a phone and every customer judges you there.",
  },
  {
    icon: Gauge,
    title: "Performance engineered",
    text: "Optimised media, disciplined JavaScript and edge delivery keep pages fast on real mobile networks, not just on a developer laptop.",
  },
  {
    icon: Search,
    title: "Search-ready architecture",
    text: "Semantic structure, structured data and clean metadata from day one — so SEO is built in, not bolted on later.",
  },
  {
    icon: ShoppingBag,
    title: "Commerce that converts",
    text: "Clear product content, honest delivery information and a checkout reduced to the steps that are genuinely necessary.",
  },
];

export function HomeWeb() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="gi-container grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <Reveal>
            <Eyebrow tone="light">Websites &amp; e-commerce</Eyebrow>
            <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-ink sm:text-[38px] lg:text-[42px]">
              Websites that carry the weight of your reputation
            </h2>
            <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-brand-slate">
              For most international businesses, the website is the first
              impression — often the only one. We design and build sites that
              look credible at first glance, load instantly, work flawlessly on
              a phone, and give your team the tools to keep it current without
              calling a developer.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map((p) => (
              <StaggerItem key={p.title}>
                <div className="h-full rounded-2xl border border-brand-line bg-brand-cloud/60 p-5 transition-colors duration-300 hover:border-brand-blue/25 hover:bg-white">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-brand-cyan">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-display text-[15px] font-bold text-ink">
                    {p.title}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-brand-slate">
                    {p.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal>
            <div className="mt-10">
              <PrimaryLink href="/services/website-development">
                Explore website development
              </PrimaryLink>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal delay={0.1}>
            <div className="relative">
              <div className="overflow-hidden rounded-[22px] border border-brand-line shadow-[0_40px_90px_-50px_rgba(8,11,16,0.6)]">
                <Image
                  src="https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1400&q=80"
                  alt="Designer reviewing a website layout on screen"
                  width={1400}
                  height={933}
                  className="h-[320px] w-full object-cover sm:h-[440px]"
                />
              </div>

              <div className="absolute -bottom-10 left-0 right-0 mx-auto w-[86%] rounded-2xl border border-brand-line bg-white p-5 shadow-[0_28px_64px_-38px_rgba(8,11,16,0.55)] sm:w-[320px]">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
                    Core Web Vitals
                  </p>
                  <span className="rounded-md bg-brand-lime/20 px-2 py-0.5 text-[10px] font-semibold text-brand-teal">
                    Healthy
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: "LCP", value: "1.2s" },
                    { label: "INP", value: "88ms" },
                    { label: "CLS", value: "0.02" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-lg bg-brand-cloud py-2.5">
                      <p className="font-display text-[15px] font-bold text-ink">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-brand-slate">{m.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-snug text-brand-slate">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue" />
                  Sample measurements shown for illustration.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
