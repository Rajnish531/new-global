import {
  Compass as CompassIcon,
  Handshake as HandshakeIcon,
  Scale as ScaleIcon,
  Leaf as LeafIcon,
} from "lucide-react";

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How much does a project cost?",
    answer:
      "We do not publish a single price, because a single price would rarely be right for you. After a short discovery conversation we put together a written proposal with a clear scope, a fixed price and a delivery date. If you are still early in planning and budgeting, we can give you an indicative range first, so you can work out whether the project fits before anyone commits to anything.",
  },
  {
    question: "How long will a project take?",
    answer:
      "A focused corporate website usually takes four to eight weeks. A business application or CRM takes six to sixteen weeks. An ERP programme runs twelve to twenty-four weeks and is normally delivered in phases. The factor that changes these numbers most is not technology — it is how quickly decisions reach us from your side, particularly around process and approvals.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. Most of our engagements are delivered remotely, and we work with client teams in other countries as well as in India. We agree working hours with you so conversations land during your day, we write everything down so nobody depends on being in the room, and we hold scheduled video reviews rather than relying on ad-hoc messages. Where a client is in a different time zone, the first thing we settle is when the overlap window is, so the arrangement is explicit rather than assumed.",
  },
  {
    question: "Can you integrate ERP and CRM with the rest of our business?",
    answer:
      "That is usually the point of building them. An ERP that cannot talk to your CRM, accounts package, marketplace or payment provider simply becomes another island of data, and the reconciliation work moves from people to spreadsheets. We design the integration layer first: which system is the source of truth for a customer, an order, a stock level or an invoice, what happens when a record changes, and how conflicts are surfaced rather than silently resolved. We build on documented APIs and webhooks, handle retries and rate limits, and test the failure cases as carefully as the working ones.",
  },
  {
    question: "How do you handle backups and disaster recovery?",
    answer:
      "Backups are encrypted, kept off-site and restored on a schedule as a test rather than assumed. An untested backup is a hope, not a safeguard. For systems we operate, we document the recovery point and recovery time objectives, monitor that scheduled jobs have actually run, and keep a rollback path for every production release. On handover we give you the backup policy, the restore procedure and the credentials, so your own provider can continue the cycle without us. We would rather talk about recovery honestly at the start than discover the gaps during an outage.",
  },
  {
    question: "Do you offer website maintenance and ongoing support?",
    answer:
      "Yes, and it is the part most websites get wrong. A site that launches and then drifts — outdated content, expired certificates, an unpatched plugin, a broken checkout — does more damage than no website at all. Our maintenance covers hosting and uptime monitoring, dependency and security patching, SSL renewals, backups, content and form checks, and a small number of agreed content changes each month. We also fix the underlying causes rather than patching symptoms, and we report what changed rather than sending a monthly list of meaningless line items.",
  },
  {
    question: "Do you sign NDAs and confidentiality agreements?",
    answer:
      "Yes, and we are comfortable doing it before the first substantive conversation. We can sign your NDA as provided, or use our own mutual confidentiality agreement, which many clients prefer because it covers commercial terms as well as confidentiality in a single document. Whichever route you choose, the agreement is in place before we receive detailed information about your business. We do not ask you to send confidential material in an unsecured email thread, and internal access is limited to the people working on your enquiry.",
  },
  {
    question: "Who owns the code and designs?",
    answer:
      "You do. On final payment, the source code, designs, documentation and infrastructure configuration for the work you commissioned are assigned to you. You receive repository access, hosting and third-party credentials, and written documentation, so your business never depends on us to keep running. We retain the right to reuse general engineering patterns and non-confidential know-how, but nothing specific to your business, your data or your design. If you would prefer to own each delivery outright rather than waiting for final payment, we can arrange that in the agreement.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every launch includes a support period where we resolve issues and tune the system under real usage. After that you can take it over completely using the documentation and training we provide, or keep us on a retainer for ongoing development, monitoring and support. There is no obligation to continue, and we will tell you when the system is stable enough for you to go it alone.",
  },
  {
    question: "How is maintenance and technical support handled?",
    answer:
      "Either way you prefer. We can provide ongoing support as a monthly retainer that reserves engineering time and fixes response targets, which suits teams running a live system. Alternatively we hand over cleanly with runbooks and training, and you work with your own IT provider. We will recommend whichever suits your team rather than pushing the retainer.",
  },
  {
    question: "Can you work with our existing systems?",
    answer:
      "Yes, and most projects require it. We start by mapping the dependencies that matter — accounting packages, CRMs, property management platforms, marketplaces, payment providers and internal tools — and agree in writing which system owns which data before anything is built. That means duplicated records, conflicting updates and reconciliation work are designed out rather than discovered later. We also review the quality of the data already in those systems, because integration rarely fixes data that was never clean, and we tell you plainly when a legacy system is the real constraint on your outcome.",
  },
  {
    question: "Can you integrate with APIs and third-party services?",
    answer:
      "That is routine work for us. We build REST and GraphQL API layers, work with webhooks and third-party SDKs, and handle the unglamorous parts that cause most integration failures: authentication, rate limits, retries, pagination and what happens when the other service is unavailable. We agree the behaviour in writing before we build, so there are no surprises at go-live.",
  },
  {
    question: "Do you build mobile applications?",
    answer:
      "Yes. We build iOS and Android apps, usually from a single codebase so both platforms stay consistent and fixes only need to be made once. We design them for the conditions they will actually be used in — often offline, often one-handed, often on a phone that is not new.",
  },
  {
    question: "Can you improve or upgrade software that already exists?",
    answer:
      "Often this is the more sensible starting point. We begin with a technical audit of the codebase, infrastructure, deployment setup and documentation, and report honestly on what is sound, what is risky and what should be left alone. From there we can stabilise what exists, upgrade it incrementally, or plan a phased rebuild — whichever is proportionate.",
  },
  {
    question: "What are your payment terms?",
    answer:
      "Most projects are split into instalments tied to delivery milestones — typically an amount on signature, a portion partway through, and the balance on handover. Retainers and support agreements are billed monthly in advance. We will propose a schedule that reflects how the work actually progresses rather than billing everything up front.",
  },
  {
    question: "What does the handover include?",
    answer:
      "Source code and repository access, infrastructure and hosting credentials, a written technical document explaining how the system is put together and how to run it, an operational runbook for the recurring tasks, and training sessions for the people who will use and maintain it. We also spend time on the handover so the people actually running the system understand it.",
  },
  {
    question: "How do you test the software?",
    answer:
      "Automated unit and integration tests run as part of every build, end-to-end tests covering the critical user journeys, and manual testing with the people who will actually use the system before launch. We also run performance, security and accessibility checks. Test results and outstanding issues are shared with you rather than being quietly marked as done.",
  },
  {
    question: "How do you protect our data and our systems?",
    answer:
      "We work to a defined security baseline: encryption in transit and at rest, role-based access with least privilege, dependency and vulnerability scanning, separated environments for development and production, and logs that can be audited. Where we handle your data, we sign a data processing agreement and keep it in a region that suits your legal requirements.",
  },
  {
    question: "Can you take over a project from another agency?",
    answer:
      "Yes, and we do it regularly. It starts with a technical audit that reviews the codebase, infrastructure, deployment setup and documentation, and gives you an honest picture of what is solid and what needs attention. From there we can stabilise the existing system, take over its care and development, or plan a phased rebuild.",
  },
  {
    question: "How do you charge for support?",
    answer:
      "Support is available either hourly for occasional work, or as a monthly retainer that reserves a defined block of engineering time and fixes response targets. The retainer is usually more predictable for teams running a live system, because you know what you are getting and what it costs before you need it.",
  },
  {
    question: "Will the system work on mobile?",
    answer:
      "Every product we build is designed mobile-first and verified at 360px, 390px, 768px and larger breakpoints. For a lot of our clients — field engineers, hotel staff, travelling salespeople — the mobile experience is the primary one rather than an afterthought, and we design it that way from the start.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    duration: "1 – 2 weeks",
    description:
      "We ask a lot of questions and then write down what we heard: how work happens today, what is not working, who uses it and what it has to achieve. It ends in a brief we both agree on, which is the document we build against.",
    outputs: ["Project brief", "Process maps", "Agreed scope and success criteria"],
  },
  {
    number: "02",
    title: "Strategy and architecture",
    duration: "1 – 2 weeks",
    description:
      "We decide how the solution gets built and why: the approach, the technology, the data model and the delivery phases. Choices are made for your situation rather than by default, and the reasoning is written down so you can challenge it.",
    outputs: ["Solution design", "Technical architecture", "Delivery roadmap"],
  },
  {
    number: "03",
    title: "Design",
    duration: "2 – 4 weeks",
    description:
      "Interfaces and journeys are designed and reviewed with you, and checked with real users where it matters. What gets built is what people can actually operate, not what looks good in a screenshot.",
    outputs: ["Interface design system", "Prototypes", "Reviewed screens"],
  },
  {
    number: "04",
    title: "Build and integrate",
    duration: "4 – 12 weeks",
    description:
      "Engineering runs in two-week cycles with something working at the end of each one. Integrations, data migration and testing happen continuously rather than being saved up for the end.",
    outputs: ["Working software every cycle", "Integrations and migration", "Automated test coverage"],
  },
  {
    number: "05",
    title: "Test and harden",
    duration: "1 – 3 weeks",
    description:
      "Functional, performance, security and accessibility testing, done with the people who will use the system, followed by the fixes and hardening that come out of it. Outstanding issues are listed honestly rather than quietly closed.",
    outputs: ["Test reports", "Performance tuning", "Security review"],
  },
  {
    number: "06",
    title: "Launch and support",
    duration: "Ongoing",
    description:
      "A controlled launch with a rollback plan, team training, full documentation handover and a support period while the system meets real production load.",
    outputs: ["Go-live and training", "Documentation handover", "Support and optimisation"],
  },
];

export const differentiators = [
  {
    title: "We start with your process",
    description:
      "Before anything is designed we document how the work actually happens, including the exceptions nobody puts in a requirements document. Those exceptions are usually where the expensive surprises live.",
  },
  {
    title: "One accountable team",
    description:
      "Strategy, design, engineering and delivery sit together rather than being handed between departments. There is one point of contact and nobody to point at when a promise and a deliverable fall apart.",
  },
  {
    title: "Modern, maintainable technology",
    description:
      "We use current, widely supported tools so your platform stays maintainable and hireable years from now, rather than depending on one specialist or an obsolete framework.",
  },
  {
    title: "Quality and security are not a final phase",
    description:
      "Code review, automated testing, dependency scanning and security checks are part of the pipeline on every change, not a conversation that happens the week before launch.",
  },
  {
    title: "Commercial terms you can read",
    description:
      "Fixed scope, visible effort and no surprise invoices. Change is entirely possible — it is simply planned and priced rather than absorbed quietly and discovered on the next invoice.",
  },
  {
    title: "Built to be handed over",
    description:
      "Documented systems with source code and infrastructure access transferred to you. Independence is a feature of the work, not something we hope you will not notice.",
  },
];

export const values = [
  {
    icon: CompassIcon,
    title: "Understand before building",
    text: "We map how work really happens, including the awkward exceptions, before designing anything. Most expensive mistakes are made in the first fortnight rather than the last.",
  },
  {
    icon: HandshakeIcon,
    title: "One accountable team",
    text: "Strategy, design and engineering sit together. No handover between a promise made and a promise delivered, and one person accountable for the outcome.",
  },
  {
    icon: ScaleIcon,
    title: "Honest advice, even when it costs us",
    text: "If a spreadsheet is the right answer, or a smaller project is the sensible one, we will say so. Long-term relationships are not built by over-selling.",
  },
  {
    icon: LeafIcon,
    title: "Built to be maintained",
    text: "Documented, understandable systems with clean handovers. We design for the engineer who maintains it after we have gone.",
  },
];

/** Trust content — written to describe our actual working practices, not claims we cannot evidence. */
export const qualityPractices = [
  {
    title: "Automated testing on every change",
    description:
      "Unit, integration and end-to-end tests run as part of the build rather than before release. If a change breaks something, the pipeline catches it before a person does.",
  },
  {
    title: "Code review as standard",
    description:
      "Every change is reviewed by someone other than the author. Reviews look at correctness, security, performance and whether the code will still make sense to a stranger in two years.",
  },
  {
    title: "Manual testing with real users",
    description:
      "Before launch, the people who will use the system day to day test it against realistic scenarios. They find the things a test script never thinks to check.",
  },
  {
    title: "Performance and accessibility checks",
    description:
      "Load, Core Web Vitals and WCAG 2.2 AA checks are run against the built product, not a design document, with the findings shared with you.",
  },
  {
    title: "Dependency and vulnerability scanning",
    description:
      "Third-party packages are scanned automatically for known vulnerabilities, with updates reviewed before they reach production.",
  },
  {
    title: "Documented handover",
    description:
      "Technical documentation, runbooks and training are prepared as the build progresses. Notes written during delivery are accurate; notes written at the end are often guesses.",
  },
];

export const securityPractices = [
  {
    title: "Encryption everywhere",
    description:
      "TLS for data in transit and managed encryption at rest for databases, backups and file storage. Secrets and API keys are held in a dedicated secret store, never in source code.",
  },
  {
    title: "Least-privilege access",
    description:
      "Access is granted by role rather than to individuals, reviewed periodically and removed the day somebody leaves. Administrators are few and their actions are logged.",
  },
  {
    title: "Separated environments",
    description:
      "Development, staging and production are isolated, with production changes going through review and a rollback path rather than a direct edit.",
  },
  {
    title: "Protected personal data",
    description:
      "We handle enquiry and customer data in line with the Digital Personal Data Protection Act 2023 in India, and with the UK and EU GDPR where those apply to the relationship.",
  },
  {
    title: "Backup and restore testing",
    description:
      "Backups are encrypted, kept off-site and restored on a schedule as a test. A backup that has never been restored is a hope, not a safeguard.",
  },
  {
    title: "Auditable records",
    description:
      "Who did what, when, is recorded in logs that survive a system rebuild. That record is what makes incident reviews and client audits possible.",
  },
];

export const supportTiers = [
  {
    name: "Launch support",
    window: "First 30 days after go-live",
    description:
      "Included with every build. We fix issues found in normal use, tune performance, answer questions from the team and hand over documentation and training.",
    includes: [
      "Issue fixing and tuning",
      "Team training and handover",
      "Monitoring setup and review",
      "Documentation and runbooks",
    ],
  },
  {
    name: "Care and support",
    window: "Ongoing, monthly",
    description:
      "A monthly arrangement with a reserved block of engineering time, agreed response targets and proactive monitoring. Suits teams running a live system with real users.",
    includes: [
      "Reserved engineering capacity",
      "Agreed response targets",
      "Monitoring, patching and backups",
      "Monthly review and roadmap input",
    ],
  },
  {
    name: "Independent handover",
    window: "Whenever you choose",
    description:
      "We hand the system over cleanly and train your own team or IT provider to run it. Documentation is written for somebody who has never seen the project before.",
    includes: [
      "Complete documentation and runbooks",
      "Training for your team or provider",
      "Code and credential transfer",
      "A defined period of final assistance",
    ],
  },
];

export const teamRoles = [
  {
    role: "Delivery and client partnership",
    responsibility:
      "Owns the relationship, keeps the scope honest and makes sure decisions get made when they are needed rather than when they are convenient.",
    commitment:
      "You get one named contact who knows your project, not a shared inbox.",
  },
  {
    role: "Solution and technical architecture",
    responsibility:
      "Decides how the system is structured, what it integrates with and which technology choices actually serve the requirement.",
    commitment:
      "Every technical decision comes with the reasoning written down, so you can challenge it.",
  },
  {
    role: "Product and interface design",
    responsibility:
      "Designs the screens and journeys, and checks them with the people who will use them rather than with other designers.",
    commitment:
      "You review working screens throughout, not a presentation at the end.",
  },
  {
    role: "Engineering and quality",
    responsibility:
      "Builds the product, writes the tests, reviews the code and owns the quality of what ships.",
    commitment:
      "Automated checks and peer review on every change, before it reaches you.",
  },
  {
    role: "Support and operations",
    responsibility:
      "Runs deployments, monitoring, backups and the service desk once the system is live.",
    commitment:
      "Agreed response targets, monthly reviews and a monthly restore test.",
  },
];
