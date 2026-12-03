import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Global Infosoft dashboard",
  },
  description: "Internal dashboard for managing the Global Infosoft website.",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-cloud">
      <main>{children}</main>
    </div>
  );
}
