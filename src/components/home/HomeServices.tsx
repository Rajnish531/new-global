import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  Code2,
  Boxes,
  Users,
  Cloud,
  Headset,
  Search,
  Megaphone,
  Smartphone,
  ShoppingBag,
} from "lucide-react";
import { getServices } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

const icons = [
  Globe,
  Code2,
  Boxes,
  Users,
  Smartphone,
  ShoppingBag,
  Cloud,
  Headset,
  Search,
  Megaphone,
];

export async function HomeServices({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  const services = await getServices();

  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div className="absolute inset-0 gi-grid-lines opacity-60" />
      <div
        className="pointer-events-none absolute right-0 top-10 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
        }}
      />
      <div className="gi-container relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow ?? "Our core services"}
              title={title ?? "Everything you need to run and grow on technology"}
              description={
                description ??
                "Ten disciplines, one accountable team. Engage a single service or combine several into a complete programme."
              }
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-brand-cyan transition-colors hover:text-white"
            >
              View all services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-400 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-cyan transition-all duration-400 group-hover:border-brand-cyan/40 group-hover:bg-brand-cyan/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[17px] font-bold leading-snug text-white">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-white/52">
                    {service.short}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white/40 transition-colors group-hover:text-brand-cyan">
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-7 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-[14.5px] text-white/60">
              Not sure which service fits your situation? We will map it with you
              in a 45-minute discovery call.
            </p>
            <Link
              href="/contact"
              className="shrink-0 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-brand-cyan hover:text-white"
            >
              Book a discovery call
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
