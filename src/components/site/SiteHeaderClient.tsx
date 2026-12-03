"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import type { NavItemShape } from "@/lib/content";

export function SiteHeaderClient({ nav }: { nav: NavItemShape[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-ink/95 backdrop-blur-xl shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)]"
          : "border-white/5 bg-ink/80 backdrop-blur-md"
      }`}
    >
      <div className="gi-container">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Logo variant="dark" showTagline />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                  {item.children ? (
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                  ) : null}
                </Link>
                {item.children ? (
                  <div className="invisible absolute left-0 top-full z-50 w-[420px] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-2xl border border-white/10 bg-navy/98 p-2 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="group/item block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                        >
                          <span className="text-[13.5px] font-semibold text-white/90 group-hover/item:text-brand-cyan">
                            {child.label}
                          </span>
                          {child.description ? (
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-white/45">
                              {child.description}
                            </span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-full border border-white/15 px-5 py-2.5 text-[13.5px] font-semibold text-white/80 transition-all duration-300 hover:border-white/35 hover:text-white md:inline-flex"
            >
              Contact
            </Link>
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(8,124,235,0.9)] transition-all duration-300 hover:shadow-[0_16px_40px_-14px_rgba(8,200,212,0.85)] sm:inline-flex"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden">
          <div className="gi-container py-8">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-white/10 py-4">
                <Link
                  href={item.href}
                  className="font-display text-[19px] font-bold text-white"
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <div className="mt-3 grid gap-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="rounded-lg px-3 py-2 text-[14px] text-white/60 transition-colors hover:bg-white/[0.06] hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3.5 text-[14px] font-semibold text-white"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-[14px] font-semibold text-white/80"
              >
                Explore Our Solutions
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
