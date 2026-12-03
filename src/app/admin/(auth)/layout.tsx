import Link from "next/link";
import { LogoMark } from "@/components/site/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <div className="pointer-events-none absolute inset-0 gi-grid-lines opacity-70" />
      <div
        className="pointer-events-none absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full opacity-30 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #087CEB 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-0 h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <header className="relative border-b border-white/10 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark className="h-9 w-9" />
            <span className="font-display text-[15px] font-extrabold text-white">
              Global Infosoft
            </span>
          </Link>
          <Link
            href="/"
            className="text-[12.5px] font-semibold text-white/55 transition-colors hover:text-white"
          >
            Back to the website
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-[440px]">{children}</div>
      </main>
    </div>
  );
}
