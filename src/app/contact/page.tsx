import { Clock, Globe2, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { ConsultationBooking } from "@/components/site/ConsultationBooking";
import { Reveal } from "@/components/site/Reveal";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { SectionHeading } from "@/components/site/primitives";
import { faqs } from "@/data/company";
import { site } from "@/data/site";
import { JsonLd, absoluteUrl, breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Global Infosoft to discuss a website, custom software, ERP, CRM or cloud project. We reply within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  const details = [
    {
      icon: Mail,
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: site.phone,
      href: `tel:${site.phone.replace(/[^+\d]/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: site.whatsapp,
      href: `https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Head office",
      value: site.location,
      sub: site.region,
    },
    {
      icon: Globe2,
      label: "Coverage",
      value: site.coverage,
    },
    {
      icon: Clock,
      label: "Working hours",
      value: site.hours,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          faqLd(faqs),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Contact Us" },
          ]),
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${absoluteUrl("/contact")}#localbusiness`,
          name: site.name,
          url: absoluteUrl("/contact"),
          email: site.email,
          telephone: site.phone,
          image: absoluteUrl(site.logo),
          address: {
            "@type": "PostalAddress",
            streetAddress: site.streetAddress,
            addressLocality: site.city,
            addressRegion: site.state,
            postalCode: site.postalCode,
            addressCountry: site.countryCode,
          },
          areaServed: { "@type": "AdministrativeArea", "name": "Worldwide (remote delivery)" },
          openingHours: "Mo-Sa 09:30-18:30",
        }}
      />
      <section className="relative overflow-hidden bg-ink">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div
          className="pointer-events-none absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #087CEB 0%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-40 right-0 h-[460px] w-[460px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
          }}
        />

        <div className="gi-container relative grid gap-14 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
          <div>
            <Reveal>
              <span className="gi-eyebrow text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                Contact us
              </span>
              <h1 className="gi-text-balance mt-5 font-display text-[34px] font-extrabold leading-[1.08] text-white sm:text-[46px]">
                Tell us what you are trying to build
              </h1>
              <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-white/60">
                Every enquiry is read by an engineer rather than passed to a
                sales queue. We reply within one business day, and the first
                conversation is a working session rather than a pitch.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-cyan/12 text-brand-cyan">
                      <detail.icon className="h-4 w-4" />
                    </span>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="mt-1 block text-[14.5px] font-medium text-white/85 transition-colors hover:text-brand-cyan"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[14.5px] font-medium leading-snug text-white/85">
                        {detail.value}
                      </p>
                    )}
                    {detail.sub ? (
                      <p className="mt-1 text-[12.5px] text-white/45">
                        {detail.sub}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-lime/12 text-brand-lime">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <p className="text-[13px] leading-relaxed text-white/55">
                  <span className="font-semibold text-white/85">
                    Confidential by default.
                  </span>{" "}
                  We are happy to sign an NDA before any detail is shared, and
                  we can work under our own mutual agreement covering your
                  commercial terms.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/12 text-brand-blue">
                  <Globe2 className="h-4 w-4" />
                </span>
                <p className="text-[13px] leading-relaxed text-white/55">
                  <span className="font-semibold text-white/85">
                    Working with clients across time zones.
                  </span>{" "}
                  Based in Jamshedpur, India, and working remotely with client
                  teams in other countries. We agree working hours with you and
                  keep the rest of the communication in writing, so nobody has
                  to guess what was agreed.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-24 bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Prefer a scheduled call?"
              title="Book a free 30-minute consultation"
              description="Pick a slot, tell us what you are trying to solve, and we will come to the call with context. No payment, no obligation, and no slide deck."
            />
            <ul className="mt-8 space-y-3">
              {[
                "An engineer joins the call, not a salesperson.",
                "We use the time to understand the problem, not to pitch a service.",
                "You leave with a clear view of what is realistic and what it takes.",
              ].map((point) => (
                <li key={point} className="flex gap-3 text-[14px] leading-relaxed text-brand-slate">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ConsultationBooking />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Before you write"
              title="Questions we are usually asked"
              description="If your question is here, you will have your answer faster. If it is not, ask it directly."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={faqs} tone="light" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
