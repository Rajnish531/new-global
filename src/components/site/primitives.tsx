import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Accent } from "@/data/services";

export const accentStyles: Record<
  Accent,
  { text: string; bg: string; border: string; gradient: string; glow: string }
> = {
  blue: {
    text: "text-brand-blue",
    bg: "bg-brand-blue",
    border: "border-brand-blue/30",
    gradient: "from-brand-blue to-brand-cyan",
    glow: "shadow-[0_14px_40px_-18px_rgba(8,124,235,0.85)]",
  },
  cyan: {
    text: "text-brand-cyan",
    bg: "bg-brand-cyan",
    border: "border-brand-cyan/30",
    gradient: "from-brand-cyan to-brand-teal",
    glow: "shadow-[0_14px_40px_-18px_rgba(8,200,212,0.85)]",
  },
  teal: {
    text: "text-brand-teal",
    bg: "bg-brand-teal",
    border: "border-brand-teal/30",
    gradient: "from-brand-teal to-brand-cyan",
    glow: "shadow-[0_14px_40px_-18px_rgba(7,155,157,0.85)]",
  },
  magenta: {
    text: "text-brand-magenta",
    bg: "bg-brand-magenta",
    border: "border-brand-magenta/30",
    gradient: "from-brand-magenta to-brand-blue",
    glow: "shadow-[0_14px_40px_-18px_rgba(231,45,145,0.8)]",
  },
  lime: {
    text: "text-brand-lime",
    bg: "bg-brand-lime",
    border: "border-brand-lime/35",
    gradient: "from-brand-lime to-brand-cyan",
    glow: "shadow-[0_14px_40px_-18px_rgba(130,213,26,0.8)]",
  },
};

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={`gi-eyebrow ${
        tone === "dark"
          ? "text-white/50"
          : "text-brand-slate"
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === "dark" ? "bg-brand-cyan" : "bg-brand-blue"
        }`}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow ? (
        <Eyebrow tone={tone} className={align === "center" ? "justify-center" : ""}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={`gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] sm:text-[38px] lg:text-[44px] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`gi-text-pretty mt-5 text-[15.5px] leading-relaxed sm:text-[16.5px] ${
            tone === "dark" ? "text-white/60" : "text-brand-slate"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PrimaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_14px_38px_-16px_rgba(8,124,235,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_46px_-16px_rgba(8,200,212,0.9)] ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function GhostLink({
  href,
  children,
  tone = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-[14.5px] font-semibold transition-all duration-300 ${
        tone === "dark"
          ? "border-white/18 text-white/85 hover:border-white/45 hover:bg-white/[0.06] hover:text-white"
          : "border-ink/15 text-ink hover:border-ink/40 hover:bg-ink hover:text-white"
      } ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0 gi-grid-lines opacity-70" />
      <div
        className="pointer-events-none absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full opacity-30 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #087CEB 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-0 h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
        }}
      />
      {image ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.06]"
            style={{ backgroundImage: `url(${image})` }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40"
            aria-hidden
          />
        </>
      ) : null}

      <div className="gi-container relative py-16 sm:py-20 lg:py-24">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[12.5px] text-white/40">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-2">
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-brand-cyan">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/70">{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 ? (
                  <span className="text-white/20">/</span>
                ) : null}
              </span>
            ))}
          </nav>
        ) : null}

        <div className={image ? "grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16" : ""}>
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="gi-text-balance mt-5 font-display text-[34px] font-extrabold leading-[1.08] text-white sm:text-[46px] lg:text-[56px]">
            {title}
          </h1>
          <p className="gi-text-pretty mt-6 max-w-2xl text-[16px] leading-relaxed text-white/62 sm:text-[17.5px]">
            {description}
          </p>
          {children ? <div className="mt-9">{children}</div> : null}
        </div>
        {image ? (
          <div className="relative hidden lg:block">
            <div className="relative overflow-hidden rounded-[22px] border border-white/12 shadow-[0_50px_110px_-50px_rgba(0,0,0,0.95)]">
              <Image
                src={image}
                alt=""
                width={1200}
                height={800}
                className="h-[380px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-6 flex items-center gap-3 rounded-xl border border-white/12 bg-navy/90 px-4 py-3 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <span className="text-[11.5px] font-medium text-white/70">
                Delivered by specialist engineers
              </span>
            </div>
          </div>
        ) : null}
        </div>
      </div>
    </section>
  );
}

export function CTABand({
  title,
  description,
  primaryLabel = "Discuss Your Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Our Solutions",
  secondaryHref = "/services",
}: {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="absolute inset-0 gi-grid-lines opacity-60" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 30% 40%, #087CEB 0%, transparent 60%), radial-gradient(circle at 70% 60%, #E72D91 0%, transparent 60%)",
        }}
      />
      <div className="gi-container relative py-20 text-center lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Eyebrow className="justify-center">Start a project</Eyebrow>
          <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-white sm:text-[40px]">
            {title}
          </h2>
          <p className="gi-text-pretty mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-white/60">
            {description}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryLink href={primaryHref}>{primaryLabel}</PrimaryLink>
            <GhostLink href={secondaryHref}>{secondaryLabel}</GhostLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Card({
  children,
  className = "",
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={`rounded-2xl border p-6 transition-all duration-300 ${
        tone === "dark"
          ? "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.055]"
          : "border-brand-line bg-white hover:border-brand-blue/30 hover:shadow-[0_18px_44px_-28px_rgba(8,11,16,0.45)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
