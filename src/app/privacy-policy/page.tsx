import { PageHero } from "@/components/site/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Global Infosoft collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "1. Information we collect",
    body: [
      "We collect only the information you choose to give us. When you submit a project enquiry, this typically includes your name, work email address, company, budget range, the nature of your enquiry and any detail you include in the message.",
      "We may also record technical information about your visit, such as browser type, device type, referring pages and pages viewed. This is used in aggregate to understand how the website performs and where to improve it.",
      "We do not collect special category personal data, and we do not sell or rent personal information to third parties.",
    ],
  },
  {
    title: "2. How we use your information",
    body: [
      "Your information is used to respond to your enquiry, to prepare a proposal or scope of work, to manage a project you commission, and to maintain our client and supplier records.",
      "We may send you relevant information about our services or articles we have published. Every such communication includes a way to unsubscribe, and we do not share your details with unrelated third parties.",
    ],
  },
  {
    title: "3. Legal basis for processing",
    body: [
      "Where we are acting as a supplier, we process personal data under a legitimate interest in responding to you and performing our contract with your organisation.",
      "Where we are acting as a separate controller — for example, when you contact us in your own capacity rather than for an employer — we rely on your consent, which you may withdraw at any time.",
    ],
  },
  {
    title: "4. Sharing and processors",
    body: [
      "We use a small number of trusted service providers to run our business, including hosting, email delivery, analytics and scheduling. They process data only on our instructions and are bound by contractual confidentiality and data protection terms.",
      "We may disclose information where required by law, to protect our rights, or as part of a corporate transaction such as a merger or sale of assets.",
    ],
  },
  {
    title: "5. International transfers",
    body: [
      "We are headquartered in Jamshedpur, Jharkhand, India, and work with clients and providers across the USA, UK, Europe and the Middle East. Where personal data is transferred outside its country of origin, we rely on appropriate safeguards such as standard contractual clauses or an adequacy decision, and we limit transfers to what is necessary.",
      "We comply with the Digital Personal Data Protection Act, 2023 and the rules made under it, and — where we handle data of individuals outside India — with the UK and EU GDPR and comparable regimes such as the UAE Federal Data Protection Law and the CCPA.",
    ],
  },
  {
    title: "6. Retention",
    body: [
      "Enquiry records are retained for as long as needed to manage the commercial relationship and to meet legal and accounting obligations. Unsuccessful enquiries are deleted after a reasonable period unless you ask us to keep them.",
    ],
  },
  {
    title: "7. Security",
    body: [
      "We apply proportionate technical and organisational measures: encryption in transit, access control on systems holding personal data, restricted internal access on a need-to-know basis, regular backup and restore testing, and staff awareness training.",
      "No system is perfectly secure. If a breach affects your personal data and creates a legally reportable risk, we will notify you and the relevant authority without undue delay.",
    ],
  },
  {
    title: "8. Your rights",
    body: [
      "Depending on where you live, you may have the right to request access to your personal data, correction of inaccuracies, deletion, restriction or portability, and to object to certain processing or object to direct marketing.",
      "To exercise any of these rights, contact us using the details on our contact page. We will respond within the timeframe required by applicable law and may ask for information to verify your identity.",
    ],
  },
  {
    title: "9. Cookies and analytics",
    body: [
      "This website uses a small number of cookies and similar technologies for essential operation, such as remembering a form submission, and for anonymous measurement of traffic and page performance.",
      "Where non-essential analytics are used, they are configured to respect regional consent requirements and can be disabled through your browser settings.",
    ],
  },
  {
    title: "10. Children",
    body: [
      "Our services are intended for businesses. We do not knowingly collect personal information from children, and if you believe a child has provided us with personal data, contact us and we will delete it.",
    ],
  },
  {
    title: "11. Changes to this policy",
    body: [
      "We update this policy when our practices or legal obligations change. The current version is always published on this page.",
    ],
  },
  {
    title: "12. Contacting us",
    body: [
      "For any privacy question, or to exercise a right described above, please contact us at info@globalinfosofts.com, by phone on +91-9431515806, or through our contact page, and mark the message for the attention of our data protection lead at our Jamshedpur head office: Floor 2, House 7, Dayal Apartment, Transport Nagar, Dimna Road, Jamshedpur 831012.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Global Infosoft collects, uses, protects and shares personal information submitted through this website."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="gi-container">
          <div className="mx-auto max-w-[820px]">
            <div className="rounded-2xl border border-brand-line bg-brand-cloud p-6">
              <p className="text-[13px] leading-relaxed text-brand-slate">
                <span className="font-semibold text-ink">Note:</span> this
                policy is provided as a template for Global Infosoft and should be
                reviewed by your own legal adviser against the jurisdictions in
                which your business operates, including India's Digital Personal
                Data Protection Act, 2023, the UK and EU GDPR, the UAE Federal
                Data Protection Law and the CCPA.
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
