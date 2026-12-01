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
      "Every engagement is scoped individually, so we do not publish a single price that would rarely fit. After a short discovery conversation we produce a written proposal with a clear scope, deliverables, timeline and fixed commercial terms. If you are early in your planning, we can also work from a ballpark range so you can budget properly before anything is committed.",
  },
  {
    question: "How long will it take?",
    answer:
      "A focused corporate website typically takes four to eight weeks, a business management system eight to sixteen weeks, and a full ERP programme twelve to twenty-four weeks delivered in phases. The single biggest factor is not technology — it is how quickly we can get decisions from your side, particularly on process and approvals.",
  },
  {
    question: "Can you work with our existing systems?",
    answer:
      "Yes. Most of our work connects to systems you already run — accounting packages, CRMs, property management platforms, marketplaces, payment providers and internal tools. We begin by mapping the dependencies that matter, then integrate deliberately with clear ownership of data on both sides.",
  },
  {
    question: "Do you work with clients outside your region?",
    answer:
      "We work internationally, with clients in the USA, UK, Europe and the Middle East. We run a distributed delivery model with overlap hours for each region, written documentation at every handover, and scheduled video reviews so communication stays precise regardless of time zones.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every launch includes a support period to resolve issues and tune the system under real usage. After that you can take over completely with the documentation and training provided, or keep us on a retainer for ongoing development, monitoring and support. There is no obligation to continue.",
  },
  {
    question: "Do you sign non-disclosure agreements?",
    answer:
      "We do, routinely and without hesitation. We work under NDA before discovery on most engagements, and we are equally comfortable with our own mutual agreement covering your commercial terms as well as confidentiality.",
  },
  {
    question: "Who owns the code and designs?",
    answer:
      "You do. On final payment, the source code, designs and documentation for the work commissioned are assigned to you. We hand over repositories, infrastructure access and full documentation, so you are never dependent on us to keep your business running.",
  },
  {
    question: "Can you take over a project from another agency?",
    answer:
      "Often, yes. We start with a technical audit that reviews the codebase, infrastructure, deployment setup and documentation, and reports honestly on what is sound and what needs attention. From there we can either stabilise the existing system or plan a phased rebuild.",
  },
  {
    question: "How do you charge for support?",
    answer:
      "Support is available either as an hourly arrangement for occasional work or as a monthly retainer that reserves a defined block of engineering and response-time commitments. The retainer approach is usually more predictable for teams running a live system.",
  },
  {
    question: "Will the system work on mobile?",
    answer:
      "Every product we build is designed mobile-first and verified at 360px, 390px, 768px and larger breakpoints. For many of our clients — field teams, hotel staff, travelling salespeople — the mobile experience is the primary one rather than an afterthought.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    duration: "1 – 2 weeks",
    description:
      "We listen, question and document. Your goals, your users, the way work happens today and the constraints we are designing around — captured in a shared brief we both agree on.",
    outputs: ["Project brief", "Process maps", "Scope & success criteria"],
  },
  {
    number: "02",
    title: "Strategy & Architecture",
    duration: "1 – 2 weeks",
    description:
      "We decide how the solution will be built and why: the approach, the technology, the data model and the delivery phases — all chosen for your context rather than by default.",
    outputs: ["Solution design", "Technical architecture", "Delivery roadmap"],
  },
  {
    number: "03",
    title: "Design",
    duration: "2 – 4 weeks",
    description:
      "Interfaces and journeys are designed, reviewed with you and validated with real users where it matters, so what is built is what people can actually use.",
    outputs: ["UI design system", "Prototypes", "Reviewed screens"],
  },
  {
    number: "04",
    title: "Build & Integrate",
    duration: "4 – 12 weeks",
    description:
      "Engineering runs in two-week cycles with a working demo at the end of each. Integrations, data migration and testing happen continuously, not at the end.",
    outputs: ["Working software each cycle", "Integrations & migration", "Test coverage"],
  },
  {
    number: "05",
    title: "Test & Harden",
    duration: "1 – 3 weeks",
    description:
      "Functional, performance, security and accessibility testing with the people who will actually use the system, plus the fixes and hardening that follow.",
    outputs: ["Test reports", "Performance tuning", "Security review"],
  },
  {
    number: "06",
    title: "Launch & Support",
    duration: "Ongoing",
    description:
      "A controlled launch with a rollback plan, team training, documentation handover and a support period while the system meets real production load.",
    outputs: ["Go-live & training", "Documentation handover", "Support & optimisation"],
  },
];

export const differentiators = [
  {
    title: "Business-first engineering",
    description:
      "We start with your process and your numbers, not with a feature list. Requirements are traced to a business outcome so you can tell whether each part of the investment paid for itself.",
  },
  {
    title: "One accountable team",
    description:
      "Strategy, design, engineering and delivery sit in the same team. That means fewer handoffs, no gaps between a promise made and a promise delivered, and one point of accountability.",
  },
  {
    title: "Modern by default",
    description:
      "We build with current, widely supported technology so your platform stays maintainable and hireable years from now — not dependent on a single specialist or a legacy framework.",
  },
  {
    title: "Security and quality built in",
    description:
      "Review, automated testing, dependency scanning and security hygiene are part of the delivery pipeline rather than a conversation that happens once, right before launch.",
  },
  {
    title: "Clear commercial terms",
    description:
      "Fixed scope, visible effort and no surprise invoices. Change is possible — it is simply planned and priced rather than absorbed quietly and discovered later.",
  },
  {
    title: "Built to be handed over",
    description:
      "Documented, self-explanatory systems with source code and infrastructure access transferred to you. Independence is a feature of the work, not an afterthought.",
  },
];

export const companyStats = [
  { value: "10+", label: "Years delivering software" },
  { value: "180+", label: "Projects delivered" },
  { value: "4", label: "Regions served" },
  { value: "92%", label: "Clients who return" },
];

export const values = [
  {
    icon: CompassIcon,
    title: "Understand before building",
    text: "We map how work actually happens — including the awkward exceptions — before designing anything. Most expensive mistakes are made in the first fortnight, not the last.",
  },
  {
    icon: HandshakeIcon,
    title: "One accountable team",
    text: "Strategy, design and engineering sit together. No handover between a promise made and a promise delivered, and one person responsible for the outcome.",
  },
  {
    icon: ScaleIcon,
    title: "Honest advice, even when it costs us",
    text: "If a spreadsheet is the right answer, or a smaller project is the sensible one, we will say so. Long-term clients are not won by over-selling.",
  },
  {
    icon: LeafIcon,
    title: "Built to be maintained",
    text: "Documented, understandable systems with clean handoffs. We design for the engineer who maintains it after we have gone.",
  },
];
