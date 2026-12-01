import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0 gi-grid-lines opacity-70" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-30 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #087CEB 0%, transparent 70%)",
        }}
      />
      <div className="gi-container relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-display text-[64px] font-extrabold leading-none text-white/10 sm:text-[88px]">
          404
        </p>
        <h1 className="mt-4 font-display text-[28px] font-extrabold text-white sm:text-[36px]">
          We could not find that page
        </h1>
        <p className="gi-text-pretty mt-4 max-w-md text-[15.5px] leading-relaxed text-white/55">
          The link may be outdated, or the page may have moved. The homepage and
          the sections below will get you back on track.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-6 py-3.5 text-[14.5px] font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border border-white/18 px-6 py-3.5 text-[14.5px] font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
          >
            Explore our services
          </Link>
        </div>
      </div>
    </section>
  );
}
