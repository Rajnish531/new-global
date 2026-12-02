import { Hero } from "@/components/home/Hero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeSoftware } from "@/components/home/HomeSoftware";
import { HomeErpCrm } from "@/components/home/HomeErpCrm";
import { HomeWeb } from "@/components/home/HomeWeb";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomePortfolio } from "@/components/home/HomePortfolio";
import { HomeTech } from "@/components/home/HomeTech";
import { HomeWhy } from "@/components/home/HomeWhy";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeContact } from "@/components/home/HomeContact";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/primitives";
import { faqs } from "@/data/company";
import { JsonLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development, ERP & IT Solutions",
  description:
    "Global Infosoft builds websites, custom software, ERP and CRM systems that help companies simplify operations, connect their teams and grow with confidence.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <Hero />
      <HomeAbout />
      <HomeServices />
      <HomeSoftware />
      <HomeErpCrm />
      <HomeWeb />
      <HomeIndustries />
      <HomePortfolio />
      <HomeTech />
      <HomeWhy />
      <HomeProcess />
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="gi-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Client questions"
              title="Frequently asked questions"
              description="The questions we are asked most often in discovery calls, answered honestly rather than optimistically."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={faqs} tone="light" />
          </Reveal>
        </div>
      </section>
      <HomeContact />
    </>
  );
}
