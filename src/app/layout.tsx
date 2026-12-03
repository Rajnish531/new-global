import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ChromeGate } from "@/components/site/ChromeGate";
import { JsonLd, SITE_URL, absoluteUrl } from "@/lib/seo";
import { site } from "@/data/site";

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

function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: absoluteUrl("/"),
        logo: absoluteUrl(site.logo),
        image: absoluteUrl(site.logo),
        email: site.email,
        telephone: site.phone,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.streetAddress,
          addressLocality: site.city,
          addressRegion: site.state,
          postalCode: site.postalCode,
          addressCountry: site.countryCode,
        },
        areaServed: { "@type": "AdministrativeArea", "name": "Worldwide (remote delivery)" },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phone,
            email: site.email,
            contactType: "sales",
            areaServed: { "@type": "AdministrativeArea", "name": "Worldwide (remote delivery)" },
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: absoluteUrl("/"),
        name: site.name,
        description: site.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-GB",
      },
    ],
  };
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl("/about") }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: absoluteUrl("/"),
    siteName: site.name,
    title: "Global Infosoft | Software That Fits the Way Your Business Works",
    description:
      "Websites, custom software and business management systems for ambitious companies worldwide.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Global Infosoft — Software That Fits the Way Your Business Works",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Infosoft | Software That Fits the Way Your Business Works",
    description:
      "Websites, custom software and business management systems for ambitious companies worldwide.",
    images: ["/opengraph-image"],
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
          <JsonLd data={organizationLd()} />
          <div className="flex min-h-screen flex-col bg-white">
            <ChromeGate header={<SiteHeader />} footer={<SiteFooter />}>
              <main className="flex-1">{children}</main>
            </ChromeGate>
          </div>
        </TooltipProvider>
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
