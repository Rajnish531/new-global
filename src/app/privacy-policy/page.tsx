import { PageHero } from "@/components/site/primitives";
import { JsonLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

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
      "We collect only the information you choose to give us. When you submit a project enquiry through our contact form, this includes your name, work email address, company name, country, phone number (if you provide it), the service you are interested in, any budget range and timeline you select, your preferred contact method, and the description you write. You may also attach a single document of up to 5 MB.",
      "When you request a consultation, we collect your name, email address, company, country, the service you want to discuss, the slot you selected, the time zone of your browser, and any notes you add.",
      "We do not use advertising trackers, third-party analytics profiles or cross-site behavioural advertising on this website. We do not collect special category personal data, and we do not sell or rent personal information to third parties.",
    ],
  },
  {
    title: "2. How we use your information",
    body: [
      "Your information is used to respond to your enquiry, to prepare a proposal or scope of work, to arrange and hold a consultation, to manage a project you commission, and to maintain our client and supplier records.",
      "We may send you relevant information about our services or articles we have published. Every such communication includes a way to unsubscribe, and we do not share your details with unrelated third parties.",
    ],
  },
  {
    title: "3. Legal basis for processing",
    body: [
      "Where we are acting as a supplier, we process personal data under a legitimate interest in responding to you and performing our contract with your organisation, and under the steps needed to take a contract at your request.",
      "Where you contact us in your own capacity rather than for an employer, we rely on your consent for any optional marketing communication, which you may withdraw at any time. Responding to your enquiry and keeping the record of it does not depend on that consent.",
    ],
  },
  {
    title: "4. Where your information is stored and who processes it",
    body: [
      "Enquiries, consultation requests and any attachment you send are written to a PostgreSQL database hosted by Neon, a managed database provider. The database currently runs in the United States (AWS region us-east-1).",
      "Notification emails are delivered through Resend, a transactional email provider. Your enquiry details are included in that email so our team can respond.",
      "Both providers act as processors on our instructions and are bound by their own data protection terms. We are the only party with access to the enquiry records.",
    ],
  },
  {
    title: "5. International transfers",
    body: [
      "We are headquartered in Jamshedpur, Jharkhand, India. Because our enquiry database and email delivery are hosted outside India, the information you submit through the contact form is transferred to the United States when it is stored and when a notification email is sent.",
      "Where we handle data of individuals outside India, we work to the principles of the UK and EU GDPR and comparable regimes such as the UAE Federal Data Protection Law and the CCPA, including limiting what we collect, restricting access to people who need it, and retaining it only as long as the purposes described here require.",
    ],
  },
  {
    title: "6. Retention",
    body: [
      "Enquiry and consultation records are retained for as long as we need them to manage the commercial relationship, to respond to any later question about a project, and to meet legal and accounting obligations. In practice we keep enquiry records for up to 24 months and consultation records for up to 12 months, unless the enquiry leads to a project, in which case the record is kept as part of the client file.",
      "Uploaded attachments are stored alongside the enquiry and deleted with it. If you ask us to remove your record earlier, we will do so, except where we are required to keep it by law.",
    ],
  },
  {
    title: "7. Security",
    body: [
      "We apply proportionate technical and organisational measures: encryption in transit, access control on systems holding personal data, restricted internal access on a need-to-know basis, regular backup and restore testing, and a rate limit on form submissions to reduce automated abuse.",
      "Enquiry records are only visible to the small number of people who need them to answer you, through a password-protected internal dashboard. No system is perfectly secure. If a breach affects your personal data and creates a legally reportable risk, we will notify you and the relevant authority without undue delay.",
    ],
  },
  {
    title: "8. Your rights",
    body: [
      "Depending on where you live, you may have the right to request access to your personal data, correction of inaccuracies, deletion, restriction or portability, and to object to certain processing or to direct marketing.",
      "To exercise any of these rights, contact us using the details on our contact page. We will respond within the timeframe required by applicable law and may ask for information to verify your identity.",
    ],
  },
  {
    title: "9. Cookies and local storage",
    body: [
      "This website does not use advertising cookies, tracking pixels or third-party analytics. A small amount of browser storage is used to remember form state while you are filling in the enquiry form, and it is cleared when the form is submitted or the page is reloaded.",
      "One cookie is set if you sign in to the internal enquiry dashboard. It is a session cookie that contains a signed token, is not readable by scripts on this site, and expires when you sign out or after eight hours.",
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
      "We update this policy when our practices or legal obligations change. The current version is always published on this page, and the date below shows when it was last reviewed.",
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
      <JsonLd
        data={breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ])}
      />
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
                <span className="font-semibold text-ink">Last reviewed:</span>{" "}
                2 December 2026. This policy describes what this website
                actually does with the information you submit. It has not been
                reviewed by an external legal adviser, and if you need a
                compliance opinion for a regulated sector or a specific
                jurisdiction, please have your own adviser check it.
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
