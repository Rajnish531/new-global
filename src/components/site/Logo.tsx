import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function LogoMark({
  className = "h-10 w-10",
  rounded = "rounded-[10px]",
}: {
  className?: string;
  rounded?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ${rounded} ${className}`}
      style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.14)" }}
    >
      <Image
        src={site.logo}
        alt={`${site.name} logo`}
        width={120}
        height={120}
        priority
        className="h-full w-full object-contain"
      />
    </span>
  );
}

export function Logo({
  variant = "dark",
  className = "",
  showTagline = false,
}: {
  variant?: "dark" | "light";
  className?: string;
  showTagline?: boolean;
}) {
  const isDark = variant === "dark";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label={`${site.name} home`}
    >
      <LogoMark className="h-11 w-11 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-[-0.02em] ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          GLOBAL <span className="text-brand-cyan">INFOSOFT</span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.22em] ${
              isDark ? "text-white/45" : "text-brand-slate"
            }`}
          >
            Software &amp; IT Solutions
          </span>
        ) : null}
      </span>
    </Link>
  );
}
