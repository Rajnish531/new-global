import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://globalinfosoft.com"),
  title: {
    default: "Global Infosoft | Software Development, ERP & IT Solutions",
    template: "%s | Global Infosoft",
  },
  description:
    "Global Infosoft builds websites, custom software, ERP and CRM systems that help companies simplify operations, connect their teams and grow with confidence.",
  keywords: [
    "custom software development",
    "ERP development",
    "CRM development",
    "web development company",
    "business management systems",
    "IT solutions",
  ],
  openGraph: {
    title: "Global Infosoft | Technology That Moves Your Business Forward",
    description:
      "Websites, custom software and business management systems for ambitious companies worldwide.",
    images: ["/brand/global-infosoft-logo.jpg"],
    type: "website",
  },
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${manrope.variable} antialiased bg-white text-ink`}
      >
        <TooltipProvider>
          <Toaster />
          <div className="flex min-h-screen flex-col bg-white">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </TooltipProvider>
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
