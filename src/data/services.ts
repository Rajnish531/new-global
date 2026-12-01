export type Accent = "blue" | "cyan" | "teal" | "magenta" | "lime";

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  short: string;
  tagline: string;
  heroTitle: string;
  heroIntro: string;
  image: string;
  accent: Accent;
  needsTitle: string;
  needs: string[];
  capabilitiesTitle: string;
  capabilities: { title: string; description: string }[];
  featuresTitle: string;
  features: string[];
  examplesTitle: string;
  examples: { title: string; description: string }[];
  delivery: { label: string; value: string }[];
};

export const accentHex: Record<Accent, string> = {
  blue: "#087CEB",
  cyan: "#08C8D4",
  teal: "#079B9D",
  magenta: "#E72D91",
  lime: "#82D51A",
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Website Development",
    navLabel: "Website Development",
    short:
      "Corporate websites, web applications and storefronts engineered for trust, speed and conversion.",
    tagline: "Websites that sell, scale and search well.",
    heroTitle: "Website Development",
    heroIntro:
      "We design and build fast, accessible, search-ready websites for companies that need to look credible on day one and keep performing as they grow — from a five-page corporate site to a multi-region storefront with a content platform behind it.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80",
    accent: "blue",
    needsTitle: "What business problems this solves",
    needs: [
      "A dated website that no longer reflects the quality of the business behind it.",
      "Slow page loads and poor Core Web Vitals that quietly cost you inbound enquiries.",
      "A site that ranks nowhere because the technical foundation was never built for search.",
      "Marketing teams blocked because content changes require a developer every time.",
      "A brand that needs to work across the UK, the Gulf, the US and Europe with one source of truth.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Strategy and content architecture",
        description:
          "We map the journeys that matter — from first impression to enquiry to handoff — and structure the site so every page has a job.",
      },
      {
        title: "Interface and interaction design",
        description:
          "Custom interface design systems built around your brand, validated with real devices and real users before a line of production code is written.",
      },
      {
        title: "Responsive front-end engineering",
        description:
          "Pixel-precise builds from 360px to 1920px using modern component frameworks, with accessibility baked in from the first component.",
      },
      {
        title: "CMS and editor experience",
        description:
          "Headless or traditional CMS integrations so your team can publish, translate and update content without calling a developer.",
      },
      {
        title: "Performance, SEO and analytics",
        description:
          "Technical SEO, structured data, image pipelines and consented analytics so performance is measurable, not guessed at.",
      },
      {
        title: "Launch and growth support",
        description:
          "Deployment, redirects, DNS, monitoring and an optimisation roadmap we review with you every quarter.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Bespoke design, not template reskins",
      "Next.js / React front-end architecture",
      "Headless CMS and API-driven content",
      "Multi-language and multi-region support",
      "Local SEO and Google Business Profile setup",
      "Structured data and technical SEO foundations",
      "WCAG 2.2 AA accessibility checks",
      "Core Web Vitals optimisation",
      "Security headers, SSL and hardened CMS access",
      "Analytics, tagging and conversion dashboards",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Corporate platform rebuild",
        description:
          "A 120-page corporate site consolidated from three platforms into one CMS, cutting publishing time from days to minutes and consolidating every regional domain under a single structure.",
      },
      {
        title: "Multi-region marketing site",
        description:
          "An English and Arabic experience with localised routing, per-market SEO metadata and a shared content model — giving teams in three regions autonomy without brand drift.",
      },
      {
        title: "Content-led publishing",
        description:
          "A resource centre with editorial workflows, review states and scheduled publishing, allowing a marketing team to double output without extra headcount.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "4 – 10 weeks" },
      { label: "Discovery call", value: "45 minutes" },
      { label: "Post-launch care", value: "30 days included" },
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    navLabel: "Custom Software Development",
    short:
      "Bespoke applications, internal tools and integrations that fit the way your business actually operates.",
    tagline: "Software that mirrors how your business works.",
    heroTitle: "Custom Software Development",
    heroIntro:
      "When off-the-shelf tools force your teams into workarounds, we build the system instead. Our engineering teams design, build and maintain business software that removes manual effort, connects the tools you already rely on, and keeps working as your processes mature.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    accent: "cyan",
    needsTitle: "What business problems this solves",
    needs: [
      "Critical workflows still living in spreadsheets that no one fully trusts.",
      "Commercial software that cannot be shaped to match your operational reality.",
      "Duplicate data entry between departments, branches or regions.",
      "Approvals, handovers and audit trails that exist only in email threads.",
      "Reporting that takes days to prepare and is out of date the moment it lands.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Discovery and process mapping",
        description:
          "We document the real workflow — including the edge cases — before writing a line of code, so the system fits the business instead of forcing it to fit the software.",
      },
      {
        title: "Architecture and platform design",
        description:
          "Modular, API-first architecture with clean separation of concerns, so new features and new channels can be added later without a rebuild.",
      },
      {
        title: "Agile delivery in two-week cycles",
        description:
          "Short iterations with a working, demonstrable product at the end of each one, plus a staging environment you can log into at any time.",
      },
      {
        title: "Quality engineering",
        description:
          "Automated unit, integration and end-to-end test suites, code review on every change and non-functional testing for load, security and accessibility.",
      },
      {
        title: "Integration and data migration",
        description:
          "Safe, repeatable integration with your existing tools and a migration plan that keeps historical data intact and verifiable.",
      },
      {
        title: "Support and evolution",
        description:
          "A dedicated maintenance window after launch, plus roadmap reviews so the platform keeps earning its place as you scale.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Web and mobile applications",
      "Internal operations portals",
      "Workflow and approval engines",
      "REST and GraphQL API layers",
      "Role-based access control",
      "Automated scheduling and reporting",
      "Payment and billing integrations",
      "Document and e-signature handling",
      "Audit logging and compliance trails",
      "Legacy system modernisation",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Operations back office",
        description:
          "A scheduling and dispatch tool that replaced whiteboard-based planning, giving planners one live view across locations and cutting manual rebooking to a single form.",
      },
      {
        title: "Data consolidation layer",
        description:
          "A nightly integration that pulls records from four legacy systems into one reporting warehouse, ending the monthly spreadsheet reconciliation cycle.",
      },
      {
        title: "Field service toolkit",
        description:
          "An offline-capable mobile app for engineers, with job capture, photo evidence and automatic sync when connectivity returns.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "8 – 16 weeks (phase one)" },
      { label: "Engagement model", value: "Dedicated squad" },
      { label: "Handover", value: "Source, docs & training" },
    ],
  },
  {
    slug: "erp-development",
    name: "ERP Development",
    navLabel: "ERP Development",
    short:
      "One operational backbone for finance, inventory, people and multi-branch reporting.",
    tagline: "One source of truth for the whole operation.",
    heroTitle: "ERP Development",
    heroIntro:
      "We build enterprise resource planning systems around the way your organisation actually operates — including the multi-entity, multi-currency, multi-branch complexity that off-the-shelf products tend to leave behind. Everything from purchasing to reporting finally speaks the same language.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    accent: "teal",
    needsTitle: "What business problems this solves",
    needs: [
      "Stock levels that are only truly known after the fact.",
      "Finance, operations and sales working from three different versions of the truth.",
      "Month-end reporting that consumes an entire finance team for a week.",
      "Multi-branch or multi-entity operations that generic ERP cannot model.",
      "Compliance, audit and traceability requirements that exceed off-the-shelf configuration.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Modular ERP architecture",
        description:
          "Finance, procurement, inventory, manufacturing, HR and analytics modules that connect through a shared data model — adopt only what you need.",
      },
      {
        title: "Warehouse and inventory control",
        description:
          "Multi-location stock, batch and serial tracking, real-time valuation, replenishment rules and cycle counting that behaves like a well-run warehouse.",
      },
      {
        title: "Financial control",
        description:
          "Multi-currency ledgers, tax handling, bank reconciliation, approval chains and period close workflows designed for audit.",
      },
      {
        title: "Role-based dashboards",
        description:
          "Every department sees the numbers that matter to them, drawn from the same underlying records — no conflicting spreadsheets.",
      },
      {
        title: "Reporting and forecasting",
        description:
          "Scheduled reports, exception alerts and cash-flow forecasting that replace the monthly report request cycle.",
      },
      {
        title: "Deployment and training",
        description:
          "Role-based training for each team, guided launch data migration and a hypercare period for go-live.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Financial ledger and general accounting",
      "Accounts payable and receivable",
      "Procurement and vendor management",
      "Inventory, warehouse and transfers",
      "Production and bill-of-materials planning",
      "Human resources and attendance",
      "Sales orders and pricing rules",
      "Fixed assets and depreciation",
      "Multi-currency and multi-entity support",
      "Custom reports, KPIs and dashboards",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Distributor ERP",
        description:
          "A single system for purchasing, multi-warehouse stock and credit control across several regional entities, giving leadership a consolidated view of margin by branch.",
      },
      {
        title: "Manufacturing planning",
        description:
          "Demand-driven production planning that converted a spreadsheet schedule into an automated plan with material shortage alerts.",
      },
      {
        title: "Field service ERP",
        description:
          "Work orders, engineer scheduling, spare parts and warranty tracking delivered as one connected workflow for service businesses.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "12 – 24 weeks (phased)" },
      { label: "Rollout", value: "Module by module" },
      { label: "Support", value: "Hypercare + retainer" },
    ],
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    navLabel: "CRM Development",
    short:
      "A sales and relationship platform that captures every enquiry, quote and follow-up automatically.",
    tagline: "Never lose a lead, a quote or a customer.",
    heroTitle: "CRM Development",
    heroIntro:
      "A CRM should be more than a contact list. We build relationship systems that capture every enquiry the moment it arrives, guide your team through a pipeline that reflects how you actually sell, and give leadership a clear view of revenue without asking three people for a status update.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    accent: "magenta",
    needsTitle: "What business problems this solves",
    needs: [
      "Enquiries arriving through email, phone and web forms that nobody can track.",
      "Sales pipelines that live in individual spreadsheets and never match reality.",
      "Slow quoting that lets faster competitors respond first.",
      "No memory of what a customer was told six months ago.",
      "Marketing activity that is never connected to the revenue it produces.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Omnichannel capture",
        description:
          "Web forms, live chat, email, WhatsApp, calls and social enquiries land in one queue with source attribution intact.",
      },
      {
        title: "Pipeline design",
        description:
          "Stages, exit criteria, automation and probability that match your sales motion — not a generic template.",
      },
      {
        title: "Quoting and proposals",
        description:
          "Fast, branded quote generation with approvals, version control and one-click conversion to an invoice.",
      },
      {
        title: "Automation",
        description:
          "Task creation, reminders, escalations, follow-up sequences and re-engagement triggers running quietly in the background.",
      },
      {
        title: "Customer 360",
        description:
          "A complete history — conversations, quotes, invoices, documents and support history — on a single record.",
      },
      {
        title: "Revenue analytics",
        description:
          "Forecast accuracy, conversion by source, rep performance and pipeline velocity without manual spreadsheet prep.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Multi-stage pipeline management",
      "Automated lead routing and scoring",
      "Quote, proposal and e-signature flow",
      "Email, chat and social inbox",
      "Territory and commission rules",
      "Task, calendar and activity automation",
      "Custom objects and fields",
      "Dunning and renewal workflows",
      "Sales forecasting dashboards",
      "Full activity history and audit trail",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "B2B sales platform",
        description:
          "A CRM for a distributor with territory ownership, approval-based discounting and automated reorder reminders for contracted accounts.",
      },
      {
        title: "Lead response engine",
        description:
          "Every website enquiry was acknowledged in minutes and routed to the right owner, with a measurable pipeline from first touch to signed order.",
      },
      {
        title: "Customer service CRM",
        description:
          "Support tickets, renewals and satisfaction surveys attached to the same customer record used by the sales team.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "6 – 12 weeks" },
      { label: "Integrations", value: "Email, telephony, ERP" },
      { label: "Migration", value: "Legacy import included" },
    ],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    navLabel: "Cloud Solutions",
    short:
      "Migration, infrastructure and DevOps that keep your platform fast, secure and always available.",
    tagline: "Infrastructure your business can depend on.",
    heroTitle: "Cloud Solutions",
    heroIntro:
      "Cloud is an enabler, not a cost centre. We plan, migrate and operate infrastructure that scales with demand, holds to security standards and keeps your teams shipping. From a first lift-and-shift to a containerised platform with automated delivery, we make the move controlled and reversible.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    accent: "cyan",
    needsTitle: "What business problems this solves",
    needs: [
      "Servers that are over-provisioned, under-monitored and expensive to keep alive.",
      "Release processes that require manual steps and out-of-hours deploys.",
      "No clear answer to where data lives, who can reach it, or what happens if it fails.",
      "Traffic spikes during peaks that take the site down.",
      "Compliance and audit requirements that were never engineered into the platform.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Cloud readiness assessment",
        description:
          "A practical audit of applications, data flows, licensing and dependencies, ending in a costed migration plan you can act on.",
      },
      {
        title: "Architecture design",
        description:
          "Target architecture covering compute, storage, networking, identity and observability — sized for your real traffic, not a generic diagram.",
      },
      {
        title: "Migration execution",
        description:
          "Phased migration with rehearsal runs, verified data reconciliation and a rollback path for every stage.",
      },
      {
        title: "CI/CD and automation",
        description:
          "Automated build, test and release pipelines with preview environments, secrets management and one-command rollback.",
      },
      {
        title: "Security and compliance",
        description:
          "Identity-first access, encryption at rest and in transit, patching, vulnerability scanning and auditable logging.",
      },
      {
        title: "Managed operations",
        description:
          "24/7 monitoring, incident response, cost tuning and capacity reviews delivered as an ongoing service.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Cloud readiness and cost assessment",
      "Migration strategy and execution",
      "Containerisation and orchestration",
      "CI/CD pipelines and preview environments",
      "Infrastructure as code",
      "Backup, disaster recovery and failover",
      "Identity, access and secrets management",
      "Monitoring, alerting and on-call runbooks",
      "Load testing and performance tuning",
      "FinOps and spend governance",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Platform consolidation",
        description:
          "Eleven servers and a patchwork of providers were consolidated into a managed container platform with automated deploys and unified monitoring.",
      },
      {
        title: "Resilience programme",
        description:
          "Documented recovery processes and tested failover turned an untested infrastructure into a service the business could rely on during peak season.",
      },
      {
        title: "Release acceleration",
        description:
          "A delivery pipeline with automated testing and preview environments reduced release lead time and removed out-of-hours deployments.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "4 – 12 weeks" },
      { label: "Engagement", value: "Project or retainer" },
      { label: "Coverage", value: "24/7 optional" },
    ],
  },
  {
    slug: "it-support",
    name: "IT Support and Technical Services",
    navLabel: "IT Support & Technical Services",
    short:
      "Dependable helpdesk, monitoring, maintenance and security cover for teams that cannot afford downtime.",
    tagline: "Always-on IT, without the overhead.",
    heroTitle: "IT Support and Technical Services",
    heroIntro:
      "Technology only creates value when it keeps working. We provide structured support cover — helpdesk, monitoring, patching, backups and security hygiene — with clear response targets and engineers who already know your systems.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=80",
    accent: "lime",
    needsTitle: "What business problems this solves",
    needs: [
      "Issues that sit with whoever happens to know the system.",
      "No defined response times, so urgency is decided by how loudly it is raised.",
      "Backups that exist but have never been restored and tested.",
      "Security patches and updates deferred indefinitely.",
      "Servers, licences and renewals managed reactively rather than planned.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Service desk",
        description:
          "A structured intake process, tiered response targets and a knowledge base that turns repeat issues into permanent fixes.",
      },
      {
        title: "Monitoring and alerting",
        description:
          "Proactive monitoring of servers, endpoints, websites and services, with alerting routed to a real engineer rather than an unattended mailbox.",
      },
      {
        title: "Patch and maintenance",
        description:
          "Scheduled, tested maintenance windows for operating systems, dependencies and third-party services, with rollback plans.",
      },
      {
        title: "Backup and recovery",
        description:
          "Automated, encrypted, off-site backups with scheduled restore drills so recovery is a rehearsed procedure, not a hope.",
      },
      {
        title: "Security operations",
        description:
          "Endpoint protection, access reviews, vulnerability scanning and security awareness guidance for your team.",
      },
      {
        title: "Asset and vendor management",
        description:
          "A current inventory of hardware, software and licences, plus renewal tracking so nothing is paid for twice or missed.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Tiered helpdesk with response targets",
      "Remote monitoring and alerting",
      "Patch and update management",
      "Backup verification and restore drills",
      "Endpoint protection and hardening",
      "User onboarding and offboarding",
      "Asset, licence and renewal tracking",
      "Vendor and third-party coordination",
      "Incident reporting and post-mortems",
      "Documented runbooks and escalation paths",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Support desk for a multi-site team",
        description:
          "A single intake channel with defined response times replaced ad-hoc personal contact, giving leadership visibility of recurring issues.",
      },
      {
        title: "Security clean-up",
        description:
          "Access reviews, enforced multi-factor authentication and a maintained patch baseline brought a client back to a defensible security standard.",
      },
      {
        title: "Recovery confidence",
        description:
          "Scheduled restore drills across servers and cloud services turned backups from a checkbox into a tested, working safety net.",
      },
    ],
    delivery: [
      { label: "Response targets", value: "From 1 hour" },
      { label: "Coverage", value: "Business hours or 24/7" },
      { label: "Reporting", value: "Monthly review" },
    ],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    navLabel: "SEO Services",
    short:
      "Technical, on-page and content foundations that earn durable, measurable search visibility.",
    tagline: "Be found for the work you want.",
    heroTitle: "SEO Services",
    heroIntro:
      "Search visibility is an engineering and editorial discipline. We build the technical foundation, structure content around real search intent, and report on rankings that translate into enquiries — not vanity metrics.",
    image:
      "https://images.unsplash.com/photo-1573883431205-98b5f10aaedb?auto=format&fit=crop&w=1600&q=80",
    accent: "blue",
    needsTitle: "What business problems this solves",
    needs: [
      "The website ranks for its own brand name and almost nothing else.",
      "Competing firms outrank you with weaker content.",
      "Site migrations that quietly destroyed months of ranking history.",
      "Local customers who cannot find you in search or maps.",
      "Reporting that shows traffic but never shows enquiries.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Technical audit",
        description:
          "Crawl, indexation, Core Web Vitals, structured data and internal linking analysed against your real pages, not a generic score.",
      },
      {
        title: "Information architecture",
        description:
          "Keyword research and intent mapping that produce a content structure search engines and humans can both follow.",
      },
      {
        title: "On-page optimisation",
        description:
          "Titles, headings, metadata, canonicalisation and internal linking applied across priority templates and pages.",
      },
      {
        title: "Content production",
        description:
          "Briefs, drafting and editorial review for pages that genuinely answer the questions your buyers ask before they contact you.",
      },
      {
        title: "Local and multi-region SEO",
        description:
          "Location pages, Google Business Profiles and hreflang setup for businesses serving several countries.",
      },
      {
        title: "Authority and link earning",
        description:
          "Digital PR, resource outreach and partner placements — earned links, never bought.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Full technical audit and remediation plan",
      "Keyword and intent research",
      "Meta tags, canonical and schema markup",
      "Internal link architecture",
      "Content briefs and editorial production",
      "Local SEO and Google Business Profile",
      "International and hreflang targeting",
      "Migration safety and redirect mapping",
      "Backlink analysis and outreach",
      "Rank, traffic and conversion reporting",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Commercial intent coverage",
        description:
          "A rebuilt service page set and supporting content brought a steady flow of high-intent enquiries from search in regions the business had never targeted.",
      },
      {
        title: "Migration recovery",
        description:
          "A structured redirect map and post-launch monitoring preserved organic visibility through a full platform change.",
      },
      {
        title: "Technical debt clearance",
        description:
          "Resolving indexation, duplicate content and Core Web Vitals issues set the conditions for content investment to pay off.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "3-month initial cycle" },
      { label: "Reporting", value: "Monthly dashboard" },
      { label: "Content", value: "Optional ongoing" },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    navLabel: "Digital Marketing",
    short:
      "Campaign strategy, paid media and content that connect spend directly to pipeline.",
    tagline: "Marketing spend you can defend.",
    heroTitle: "Digital Marketing",
    heroIntro:
      "We run campaigns with a clear commercial argument: know the audience, run the channels that fit them, and connect every conversion back to the pipeline. Creative, media buying and analytics work together instead of being commissioned separately.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    accent: "magenta",
    needsTitle: "What business problems this solves",
    needs: [
      "Paid campaigns generating traffic that never becomes revenue.",
      "Creative assets that were never tested against a clear hypothesis.",
      "Reporting on impressions and clicks while the pipeline stays flat.",
      "A website that converts visitors poorly once they finally arrive.",
      "Marketing and sales teams working from separate definitions of a lead.",
    ],
    capabilitiesTitle: "How we deliver it",
    capabilities: [
      {
        title: "Positioning and messaging",
        description:
          "A clear account of who you are for, what you replace and why you win — the basis every channel then executes against.",
      },
      {
        title: "Channel strategy",
        description:
          "Search, social, email and paid placements selected on audience behaviour and commercial fit, not on trend.",
      },
      {
        title: "Campaign execution",
        description:
          "Structured testing of audiences, creative and landing pages with disciplined budget pacing and documented learnings.",
      },
      {
        title: "Landing pages and conversion design",
        description:
          "Purpose-built landing experiences with clear value, proof and a frictionless path to enquiry.",
      },
      {
        title: "Marketing automation",
        description:
          "Lifecycle email, segmentation and lead scoring that nurture prospects without manual list work.",
      },
      {
        title: "Attribution and reporting",
        description:
          "Measurement tied to qualified pipeline and revenue, so budget moves toward what demonstrably works.",
      },
    ],
    featuresTitle: "Capabilities included",
    features: [
      "Go-to-market and positioning workshops",
      "Search and social paid media",
      "Email marketing and lifecycle automation",
      "Content and creative production",
      "Conversion rate optimisation",
      "Landing page design and build",
      "Audience segmentation and lead scoring",
      "Tagging, tracking and attribution setup",
      "Budget planning and pacing",
      "Monthly performance reviews",
    ],
    examplesTitle: "Typical outcomes",
    examples: [
      {
        title: "Account-based campaigns",
        description:
          "A small, precisely targeted programme aimed at named enterprise accounts with tailored landing experiences and direct follow-up.",
      },
      {
        title: "Lifecycle nurture",
        description:
          "Segmented email journeys for enquiry, quote and post-purchase stages replaced one broadcast list with relevant, measurable communication.",
      },
      {
        title: "Conversion programme",
        description:
          "Tested landing pages and form simplification increased the rate at which existing traffic turned into qualified enquiries.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "3-month cycles" },
      { label: "Media spend", value: "Transparent pass-through" },
      { label: "Reporting", value: "Live dashboard + review" },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
