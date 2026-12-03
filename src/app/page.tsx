import { getPageSections, getFaqs } from "@/lib/content";
import { PageSections } from "@/components/blocks/PageSections";
import { Hero } from "@/components/home/Hero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeSolutions } from "@/components/home/HomeSolutions";
import { HomeIndustries } from "@/components/home/HomeIndustries";
import { HomePortfolio } from "@/components/home/HomePortfolio";
import { HomeTech } from "@/components/home/HomeTech";
import { HomeWhy } from "@/components/home/HomeWhy";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { HomeContact } from "@/components/home/HomeContact";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/primitives";
import { JsonLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development, ERP & IT Solutions",
  description:
    "Global Infosoft builds websites, custom software, ERP and CRM systems that help companies simplify operations, connect their teams and grow with confidence.",
  path: "/",
});

/**
 * The homepage.
 *
 * When the owner has arranged blocks in the visual builder, those blocks are
 * rendered instead. Until then the original hand-built layout is used, so the
 * site never looks broken while the dashboard is being set up.
 */
export default async function HomePage() {
  const [sections, faqs] = await Promise.all([
    getPageSections("/"),
    getFaqs("/"),
  ]);

  if (sections && sections.length) {
    return (
      <>
        <JsonLd data={faqLd(faqs)} />
        <PageSections sections={sections} />
      </>
    );
  }

  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <Hero />
      <HomeAbout />
      <HomeServices />
      <HomeSolutions />
      <HomeIndustries />
      <HomePortfolio />
      <HomeTech />
      <HomeWhy />
      <HomeProcess />
      <HomeTestimonials />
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
