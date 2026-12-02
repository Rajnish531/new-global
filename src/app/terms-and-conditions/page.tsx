import { PageHero } from "@/components/site/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "The terms that apply to the use of the Global Infosoft website and to engagements undertaken with us.",
  path: "/terms-and-conditions",
});

const sections = [
  {
    title: "1. Acceptance of these terms",
    body: [
      "By using this website you agree to these terms. If you do not accept them, please stop using the site. These terms apply to the use of this website only; engagements for services are governed by a separate written agreement between the parties.",
    ],
  },
  {
    title: "2. About this website",
    body: [
      "This website is published by Global Infosoft, a company headquartered in Jamshedpur, Jharkhand, India. We take care to keep information accurate and up to date, but we do not warrant that every item is complete or current. Content is provided for general information and does not constitute professional advice.",
      "Portfolio entries on this site are illustrative concept projects created with sample data. They demonstrate our approach and design standards. They are not client case studies, and no real customer, engagement or performance outcome is represented.",
    ],
  },
  {
    title: "3. Intellectual property",
    body: [
      "The Global Infosoft name, logo and all materials on this site — including text, design, interface concepts, illustrations and code — are the property of Global Infosoft or its licensors, and are protected by intellectual property law.",
      "You may view, download and print material from this site for your own internal business evaluation. You may not reproduce, republish, resell or create derivative works from it without written permission.",
    ],
  },
  {
    title: "4. Enquiries and estimates",
    body: [
      "Information you submit through our enquiry forms is used to prepare a response. Any discussion of scope, budget or timeline is indicative and non-binding until confirmed in a written proposal and signed agreement.",
      "We are not obliged to respond to every enquiry, and we reserve the right to decline work we do not believe we can deliver well.",
    ],
  },
  {
    title: "5. Links to other sites",
    body: [
      "This site may link to third-party websites for reference. We do not control those sites and are not responsible for their content, accuracy or practices. A link does not imply endorsement.",
    ],
  },
  {
    title: "6. Limitation of liability",
    body: [
      "To the extent permitted by law, we exclude liability for any loss arising from reliance on information published on this site, or from the unavailability of the site or any linked material.",
      "Nothing in these terms limits liability for fraud, fraudulent misrepresentation, death or personal injury caused by negligence, or any other liability that cannot lawfully be limited.",
    ],
  },
  {
    title: "7. Governing law",
    body: [
      "These terms are governed by the laws of India, which apply at our place of establishment in Jamshedpur, Jharkhand, and the courts there have exclusive jurisdiction, without prejudice to any mandatory consumer protections available to you where you live.",
      "Where you engage us as a supplier, the governing law and jurisdiction of that engagement are set out in the written agreement we sign with you.",
    ],
  },
  {
    title: "8. Changes",
    body: [
      "We may update these terms from time to time. The version published on this page applies to your use of the site from the moment it is published.",
    ],
  },
  {
    title: "9. Contact",
    body: [
      "Questions about these terms can be sent to us through our contact page, or by email to info@globalinfosofts.com or by phone on +91-9431515806. We will respond as soon as we reasonably can.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="The terms that apply to the use of this website. Engagements for our services are governed separately by a written agreement."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="gi-container">
          <div className="mx-auto max-w-[820px]">
            <div className="rounded-2xl border border-brand-line bg-brand-cloud p-6">
              <p className="text-[13px] leading-relaxed text-brand-slate">
                <span className="font-semibold text-ink">Note:</span> this
                document is provided as a template for Global Infosoft and should
                be reviewed by your own legal adviser before being treated as
                the final published terms of the business.
              </p>
            </div>

            <div className="mt-10 space-y-10">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="font-display text-[19px] font-extrabold text-ink sm:text-[21px]">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.body.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className="gi-text-pretty text-[15.5px] leading-[1.75] text-brand-slate"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
