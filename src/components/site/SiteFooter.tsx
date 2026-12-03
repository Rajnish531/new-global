import Link from "next/link";
import { Mail, MapPin, ArrowUpRight, Phone } from "lucide-react";
import { getFooterNav, getSiteSettings } from "@/lib/content";
import { LogoMark } from "./Logo";

export async function SiteFooter() {
  const [footerNav, site] = await Promise.all([getFooterNav(), getSiteSettings()]);

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/40 to-transparent" />
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #087CEB 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #E72D91 0%, transparent 70%)" }}
      />

      <div className="gi-container relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-12 w-12" />
              <span className="font-display text-[18px] font-extrabold tracking-[-0.02em]">
                GLOBAL <span className="text-brand-cyan">INFOSOFT</span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-white/55">
              {site.description}
            </p>

            <div className="mt-8 space-y-3 text-[14px] text-white/60">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04]">
                  <Mail className="h-4 w-4 text-brand-cyan" />
                </span>
                {site.email}
              </a>
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04]">
                  <Phone className="h-4 w-4 text-brand-cyan" />
                </span>
                {site.phone}
              </a>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04]">
                  <MapPin className="h-4 w-4 text-brand-cyan" />
                </span>
                <span className="pt-1.5 leading-relaxed">
                  <span className="block font-medium text-white/85">
                    {site.region}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-white/45">
                    {site.location}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h4 className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white/40">
                  {group.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[13.5px] text-white/65 transition-colors hover:text-white"
                      >
                        <span className="h-px w-0 bg-brand-cyan transition-all duration-300 group-hover:w-3" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-[12.5px] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-white/70">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white/70"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-white/70 transition-colors hover:text-brand-cyan"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
