export type Accent = "blue" | "cyan" | "teal" | "magenta" | "lime";

export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  short: string;
  tagline: string;
  heroTitle: string;
  heroIntro: string;
  image: string;
  imageAlt: string;
  accent: Accent;
  problemsTitle: string;
  problems: { title: string; description: string }[];
  capabilitiesTitle: string;
  capabilities: { title: string; description: string }[];
  featuresTitle: string;
  features: string[];
  approachTitle: string;
  approach: { title: string; description: string }[];
  technologiesTitle: string;
  technologies: string[];
  applicationsTitle: string;
  applications: { title: string; description: string }[];
  examplesTitle: string;
  examples: { title: string; description: string }[];
  faqs: ServiceFaq[];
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
      "Corporate websites, web applications and storefronts built to load fast, read clearly and turn visitors into enquiries.",
    tagline: "A website that earns its place in your business.",
    heroTitle: "Website Development",
    heroIntro:
      "Your website is often the first thing a potential client sees and the last thing they remember before contacting you. We build sites that make a good impression in seconds, load properly on a phone, work for search engines, and give your team a content system they can actually use without calling a developer.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80",
    imageAlt:
      "A designer reviewing a website layout on a large desktop monitor",
    accent: "blue",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "The site looks dated and undersells the business",
        description:
          "The work behind the website is good, but the site still looks like it was built five years ago, and prospects quietly decide the company has fallen behind.",
      },
      {
        title: "It loads slowly on mobile",
        description:
          "Most visitors arrive on a phone on a mediocre connection. If the page takes five seconds to appear, most of them leave before it arrives.",
      },
      {
        title: "Nobody can find it on Google",
        description:
          "The site has content but no technical foundation — no proper structure, no metadata, no local targeting — so it simply does not appear in search.",
      },
      {
        title: "Marketing is blocked by the build",
        description:
          "Every small change requires a developer and a week of waiting, so the site stops changing while the business moves on.",
      },
      {
        title: "It only works in one market",
        description:
          "A single-language site for a business that sells across the UK, the Gulf and Europe means every region is underserved.",
      },
    ],
    capabilitiesTitle: "What we build",
    capabilities: [
      {
        title: "Site structure and content model",
        description:
          "We map the journeys that matter — first impression, comparison, enquiry — and structure pages around them, so each page has a clear job and a clear next step.",
      },
      {
        title: "Interface design",
        description:
          "Custom interfaces built around your brand and your customers, checked on real devices and with real screen sizes before a line of production code is written.",
      },
      {
        title: "Front-end engineering",
        description:
          "Fast, accessible front ends built from a component system, so pages stay consistent and new sections can be added without redesigning everything.",
      },
      {
        title: "CMS and editor experience",
        description:
          "A content management system your marketing team can operate — publishing, translation, scheduling and approvals without waiting on anyone.",
      },
      {
        title: "Search, speed and measurement",
        description:
          "Technical SEO, structured data, image handling and analytics setup so performance is measured rather than assumed.",
      },
      {
        title: "Launch and aftercare",
        description:
          "Deployment, redirects, DNS, monitoring and a prioritised list of improvements we review with you after launch.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Bespoke design rather than a template reskin",
      "Responsive from 360px up to wide desktop",
      "WCAG 2.2 AA accessibility checks",
      "Headless or traditional CMS integration",
      "Technical SEO and structured data",
      "Google Business Profile and local listings setup",
      "Multi-language and multi-region routing",
      "Analytics, tagging and conversion tracking",
      "Image optimisation and lazy loading",
      "Security headers, SSL and hardened CMS access",
      "Documentation and training handover",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We start with what the site has to achieve",
        description:
          "Enquiries, calls, downloads, sign-ups — whichever matters. We agree the goal before we discuss pages, because a site that does not need to convert anything does not need to exist.",
      },
      {
        title: "We design in the browser, not in a slide",
        description:
          "You see working pages early, on a real device, rather than a static mock-up. That means fewer surprises and faster feedback.",
      },
      {
        title: "We build in short, visible stages",
        description:
          "Every stage produces something you can open and use, so you are never three months into a project wondering where it has got to.",
      },
      {
        title: "We hand over a system, not a website",
        description:
          "You receive documentation, a CMS your team can use and training for the people who will publish content.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sanity / Contentful",
      "Vercel / AWS",
      "Google Search Console",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Corporate websites",
        description:
          "Company sites that need to hold up to scrutiny from customers, investors and recruitment candidates.",
      },
      {
        title: "Marketing and campaign sites",
        description:
          "Landing pages and campaign hubs built to be launched quickly, measured properly and updated without a developer.",
      },
      {
        title: "Multi-region sites",
        description:
          "Sites serving several countries with correct language, currency, local search targeting and regional contact details.",
      },
      {
        title: "Resource centres",
        description:
          "Guides, articles and documentation organised so your prospects can find answers before they need to ask.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Corporate platform rebuild",
        description:
          "A 120-page corporate site consolidated from three platforms into one CMS, which cut publishing time from days to minutes and brought every regional domain under one structure.",
      },
      {
        title: "Multi-region marketing site",
        description:
          "An English and Arabic experience with per-market metadata and a shared content model, giving teams in three regions autonomy without the brand drifting apart.",
      },
      {
        title: "Content-led publishing",
        description:
          "A resource centre with editorial workflows, review states and scheduled publishing, so the marketing team could double output without extra headcount.",
      },
    ],
    faqs: [
      {
        question: "How long does a website take?", answer: "It depends on the scope, and we will tell you the realistic range after the first call rather than quoting an optimistic one. A focused marketing or corporate website usually takes four to eight weeks from brief to launch, including content gathering, design, build, review rounds and testing. A larger site with many pages, multiple languages or a full content management platform takes longer, typically ten to sixteen weeks. If a deadline is fixed, say so early, because we can sometimes narrow the first release to the pages that matter most and add the rest afterwards.",
      },
      {
        question: "Can we keep the design we already have?", answer: "Yes, we can build to the design you already have, and where the design is sound that is a sensible way to keep the project focused. More often we find the existing design was made for a different business or a different era, and we would rather build something that fits how you operate now. Either way we will say what we would keep and what we would change, with the reasoning explained, so the decision stays yours rather than ours. We can also work from a competitor's site as a general reference, provided the result is your own design.",
      },
      {
        question: "Will our team be able to update the content?", answer: "Yes. We set up the content management system around how your team already works, so editing a page feels like updating a document rather than editing a template. We include a hands-on training session with the people who will use it, plus short written instructions and a recording of the common tasks. If your team would rather not deal with it at all, we can run content updates for you as part of a support arrangement, and you can change that arrangement whenever you want.",
      },
      {
        question: "Do you write the website copy?", answer: "We can, and many clients appreciate it because writing about your own business is harder than it looks and time is short. We research the subject, interview the people who know it best, draft the pages and then edit them together with you. We are equally happy working with copy your marketing team or a freelance writer has produced, where our focus is structure, clarity, tone and search intent. Whichever route you take, someone with real knowledge of your business reviews the final words before they go live.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "4 – 10 weeks" },
      { label: "First conversation", value: "45 minutes, no charge" },
      { label: "After launch", value: "30 days of support included" },
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    navLabel: "Custom Software Development",
    short:
      "Bespoke applications, internal tools and integrations that fit how your business already works.",
    tagline: "Software built around your process, not the other way round.",
    heroTitle: "Custom Software Development",
    heroIntro:
      "Off-the-shelf tools are built for a general case. The moment your business has a process nobody else has, teams start working around the software instead of inside it — copying data between systems, keeping shadow spreadsheets, losing things in inboxes. We build the system that removes that friction, and we build it so it still makes sense three years from now.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Close-up of a circuit board showing structured electronic components",
    accent: "cyan",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "Important work lives in spreadsheets",
        description:
          "Somebody's spreadsheet holds the real stock, the real pipeline or the real project plan — and nobody else knows how it works, including the person who wrote it.",
      },
      {
        title: "The same information gets entered twice",
        description:
          "Sales retypes something the warehouse already knows, finance rekeys what the customer already typed. The duplication is invisible in the system and very visible in the wage bill.",
      },
      {
        title: "Software forces a bad process",
        description:
          "The tool works for a generic business, so your team routes around it. Those workarounds become permanent, and the cost grows quietly.",
      },
      {
        title: "Approvals live in email",
        description:
          "Who approved what, and when, is buried in a mailbox. That is uncomfortable when a customer complains and very uncomfortable when an auditor asks.",
      },
      {
        title: "Reporting takes days and is out of date",
        description:
          "By the time the numbers reach the leadership team, the situation they describe has already changed.",
      },
    ],
    capabilitiesTitle: "What we build",
    capabilities: [
      {
        title: "Process mapping and discovery",
        description:
          "We document how the work really happens, including the awkward exceptions that never make it into a requirements document, before designing anything.",
      },
      {
        title: "Architecture and platform design",
        description:
          "A modular, API-first design so new features and new channels can be added later without a rebuild, and so parts can be handed to another team if that becomes necessary.",
      },
      {
        title: "Delivery in two-week cycles",
        description:
          "Short iterations, each ending with something you can log into and use, plus a staging environment you can look at whenever you want.",
      },
      {
        title: "Testing and quality engineering",
        description:
          "Automated unit, integration and end-to-end tests, code review on every change, and load, security and accessibility testing before launch.",
      },
      {
        title: "Integration and migration",
        description:
          "Deliberate integration with the systems you already run, and a migration plan that keeps historical data intact and verifiable.",
      },
      {
        title: "Support and evolution",
        description:
          "A support window after launch, then roadmap reviews so the platform keeps earning its place as the business grows.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Web and mobile applications",
      "Internal operations portals",
      "Workflow and approval engines",
      "REST and GraphQL API layers",
      "Role-based access control",
      "Scheduled jobs and automated reporting",
      "Payment and billing integrations",
      "Document handling and e-signature flows",
      "Audit logging and compliance trails",
      "Legacy system modernisation",
      "Data import and migration",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We look at the work before we look at the screen",
        description:
          "Before any design, we watch how a real person does the job. The exceptions we find there are usually the parts that make the difference later.",
      },
      {
        title: "We build the risky part first",
        description:
          "The integration or the calculation that could derail the project gets built and proven early, while there is still time to change course.",
      },
      {
        title: "We show you working software every two weeks",
        description:
          "You will always know what has been built, what is next and whether the current direction is worth continuing.",
      },
      {
        title: "We write the documentation as we go",
        description:
          "Not at the end. Handover notes written during the build are accurate; handover notes written at the end are often guesses.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "React / Next.js",
      "Node.js / NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma / Drizzle",
      "Redis",
      "Docker",
      "AWS / Azure",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Operations platforms",
        description:
          "Systems that coordinate branches, sites, teams and stock in one place instead of across a dozen spreadsheets.",
      },
      {
        title: "Field and service tools",
        description:
          "Applications for engineers, drivers and technicians that work in poor connectivity and sync when signal returns.",
      },
      {
        title: "Document and approval flows",
        description:
          "Contracts, purchase orders and claims routed to the right person with a complete, exportable history.",
      },
      {
        title: "Data consolidation",
        description:
          "A single reporting layer pulling from several legacy systems so the numbers agree and the reconciliation cycle ends.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Operations back office",
        description:
          "A scheduling and dispatch tool that replaced whiteboard planning, giving planners one live view across locations and reducing rebooking to a single form.",
      },
      {
        title: "Data consolidation layer",
        description:
          "A nightly integration pulling records from four legacy systems into one reporting warehouse, which ended the monthly spreadsheet reconciliation.",
      },
      {
        title: "Field service toolkit",
        description:
          "An offline-capable mobile application for engineers, with job capture, photo evidence and automatic sync once connectivity returns.",
      },
    ],
    faqs: [
      {
        question: "Is custom software worth it, or should we buy something off the shelf?",
        answer:
          "If a product exists that does 90% of what you need and the last 10% does not matter, buy it. Custom development earns its cost when your process is genuinely different, when the workaround is costing you real money, or when the data has to sit inside your own systems for regulatory reasons. We will tell you which side of that line you are on.",
      },
      {
        question: "How do we avoid a project that never ends?",
        answer:
          "We agree a scope in writing before we start, and we work in two-week cycles against it. Anything new goes through change control so it is priced and scheduled rather than quietly absorbed. If the original scope turns out to be wrong, that is a conversation in week two, not week forty.",
      },
      {
        question: "Who owns the code at the end?", answer: "You do. On final payment, the source code, design files, infrastructure configuration, database schema and documentation are assigned to you in writing. You can host it, extend it, or take it to another agency, and they can pick it up without a difficult handover. We build with that in mind from the start: meaningful naming, version control history and setup documentation that explains how the pieces fit together. We also record a walkthrough so the person inheriting the work is not starting from nothing.",
      },
      {
        question: "Can you work with our existing software?", answer: "Yes, and most projects require it. A new system rarely replaces everything at once, so the first task is to map what you already run, including the accounting package, the CRM and the spreadsheet that quietly runs half the business, and agree which system owns which data. Then we integrate deliberately, using documented interfaces where they exist and a controlled data exchange where they do not. The goal is that your team does not enter the same customer, order or invoice twice, and nobody is left maintaining two conflicting versions of the truth.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "8 – 16 weeks for phase one" },
      { label: "Engagement model", value: "Dedicated squad" },
      { label: "Handover", value: "Source code, documentation and training" },
    ],
  },
  {
    slug: "erp-development",
    name: "ERP Development",
    navLabel: "ERP Development",
    short:
      "One operational backbone for finance, inventory, purchasing, people and multi-branch reporting.",
    tagline: "One version of the truth, across every branch.",
    heroTitle: "ERP Development",
    heroIntro:
      "Most ERP projects fail for the same reason: the software is a generic model of a business, and the business has to bend to fit it. We build ERPs around the way your organisation actually operates — the multi-entity structures, the multi-currency ledgers, the approvals that differ by branch — so purchasing, stock, finance and reporting finally agree with each other.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Business analytics charts displayed on a dashboard screen",
    accent: "teal",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "Stock is only truly known after the fact",
        description:
          "The system says you have 200 units. The warehouse says you have 60. The difference is found during a stock count, at the worst possible moment.",
      },
      {
        title: "Three departments, three answers",
        description:
          "Finance, operations and sales each report different figures from their own systems, and every month-end becomes an argument about which one is right.",
      },
      {
        title: "Month-end consumes a week",
        description:
          "The finance team spends its first working week of every month assembling a report that was already known at the end of the previous one.",
      },
      {
        title: "Multi-branch reality breaks generic tools",
        description:
          "Each branch has slightly different pricing, tax treatment and approval rules, and configuring that into off-the-shelf software becomes a project of its own.",
      },
      {
        title: "Audit trails do not exist",
        description:
          "When someone asks how a stock adjustment or a payment was approved three months ago, there is no reliable answer.",
      },
    ],
    capabilitiesTitle: "What we build",
    capabilities: [
      {
        title: "Modular architecture",
        description:
          "Finance, procurement, inventory, production, HR and analytics modules over a shared data model, so you adopt what you need rather than everything at once.",
      },
      {
        title: "Inventory and warehousing",
        description:
          "Multi-location stock with batch and serial tracking, live valuation, replenishment rules and cycle counting that behaves like a well-run warehouse.",
      },
      {
        title: "Financial control",
        description:
          "Multi-currency ledgers, tax handling, reconciliation, approval chains and period-close workflows designed with your accountant rather than around them.",
      },
      {
        title: "Role-based dashboards",
        description:
          "Every department sees the numbers that matter to them, drawn from the same records — so there is no second version of the truth.",
      },
      {
        title: "Reporting and forecasting",
        description:
          "Scheduled reports, exception alerts and cash-flow forecasts that replace the monthly report request cycle.",
      },
      {
        title: "Deployment and training",
        description:
          "Guided data migration, role-based training for each team and a hypercare period for the first weeks after go-live.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "General accounting and financial ledger",
      "Accounts payable and receivable",
      "Purchase orders and vendor management",
      "Inventory, warehouses and transfers",
      "Production and bill-of-materials planning",
      "Human resources, payroll inputs and attendance",
      "Sales orders and pricing rules",
      "Fixed assets and depreciation",
      "Multi-currency and multi-entity support",
      "Custom KPIs, dashboards and scheduled exports",
      "Role permissions and approval matrix",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We agree the data model before the screens",
        description:
          "The data model is the part that is expensive to change later. We settle that first, in plain language, with the people who will own the records.",
      },
      {
        title: "We go live in phases, not all at once",
        description:
          "One module, one location, one team at a time. Each phase proves the approach before the next one carries more risk.",
      },
      {
        title: "We test with your data, not our examples",
        description:
          "Reconciliation, cut-off dates, tax treatment and rounding are all tested against a sample of your real records before go-live.",
      },
      {
        title: "We train the people who will use it daily",
        description:
          "Not a demo. Sessions built around each team's actual work, with reference material they keep.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "React",
      "NestJS / Node.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis queues",
      "Docker",
      "AWS / Azure",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Distribution and wholesale",
        description:
          "Purchasing, multi-warehouse stock and credit control across several entities, with margin visible by branch.",
      },
      {
        title: "Manufacturing",
        description:
          "Demand-driven production planning with material shortage alerts, replacing a spreadsheet schedule.",
      },
      {
        title: "Service businesses",
        description:
          "Work orders, engineer scheduling, spare parts and warranty tracking delivered as one workflow.",
      },
      {
        title: "Multi-branch retail",
        description:
          "Store, warehouse and online stock moving in real time, with one set of numbers for buyers and leadership.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Distributor ERP",
        description:
          "A single system for purchasing, multi-warehouse stock and credit control across several regional entities, giving leadership a consolidated view of margin by branch.",
      },
      {
        title: "Manufacturing planning",
        description:
          "Demand-driven production planning that converted a spreadsheet schedule into an automated plan with shortage alerts before a line stopped.",
      },
      {
        title: "Field service ERP",
        description:
          "Work orders, engineer scheduling, spare parts and warranty tracking delivered as one connected workflow for a service business.",
      },
    ],
    faqs: [
      {
        question: "Is this a lot of work?",
        answer:
          "ERP is the largest type of project we run, and it should be treated as a programme rather than a single build. Most clients start with one module that solves the worst problem — often inventory or purchasing — and add from there. Trying to replace everything at once is how ERP programmes lose momentum.",
      },
      {
        question: "How long before we see value?", answer: "Most clients get value from the first phase, which typically runs eight to twelve weeks. We design each phase to remove a specific, felt pain such as fewer spreadsheet errors, faster order handling, or a website that finally generates enquiries, rather than to complete a module list. That way you are not waiting a year for benefits to start, and if priorities change the work already done still counts. We also agree what success looks like at the start of each phase, so there is a fair way to judge whether it was worth doing.",
      },
      {
        question: "Can it handle more than one company or currency?", answer: "Yes. Multi-entity and multi-currency support is designed in from the start rather than retrofitted later, which is cheaper and far less risky. We would rather know about your holding company structure, the currencies you invoice in and the legal entities you report across on day one. Amounts are stored in a base currency with the conversion rate recorded against each transaction, so reporting stays accurate even when rates move. If a requirement is genuinely new, we will flag it during design rather than surprise you at go-live.",
      },
      {
        question: "What about our accountant?", answer: "We involve your accountant during the design phase rather than at handover, because they are the person who has to live with the result. Ledger structure, tax treatment, period close procedures, audit trail and the reports they expect to see all get reviewed by them while things are still changeable. Adjusting a report design in week three is a conversation; adjusting it after three months of data has been entered is a project. We also document the accounting logic so it stays consistent when the people responsible for it change.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "12 – 24 weeks, delivered in phases" },
      { label: "Rollout", value: "Module by module, branch by branch" },
      { label: "Support", value: "Hypercare period, then optional retainer" },
    ],
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    navLabel: "CRM Development",
    short:
      "A sales and relationship system that captures every enquiry, guides the pipeline and quotes in minutes.",
    tagline: "Know exactly where every deal stands.",
    heroTitle: "CRM Development",
    heroIntro:
      "A CRM should answer three questions without anyone having to check: how many enquiries came in, what is happening to each of them, and what is likely to close this month. We build systems that do that. Every enquiry lands in one place with its source attached, moves through stages that match how your team really sells, and turns into a quote without slowing anyone down.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A sales team reviewing a pipeline on a shared screen",
    accent: "magenta",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "Enquiries arrive and then vanish",
        description:
          "Website forms, phone calls and trade-show conversations end up in different places, and the ones that fall between them are simply lost.",
      },
      {
        title: "The pipeline is a spreadsheet per person",
        description:
          "Each salesperson has their own view of what is happening. Leadership gets a number every Friday and has no way of knowing how reliable it is.",
      },
      {
        title: "Quoting takes days",
        description:
          "Building a proposal means finding the right price list, checking the margin, formatting it and getting it approved. Competitors who quote in an hour win the work.",
      },
      {
        title: "Nobody remembers the last conversation",
        description:
          "A customer calls back after four months and the person taking the call has no idea what was promised, by whom, or at what price.",
      },
      {
        title: "Marketing spend is never connected to revenue",
        description:
          "Campaigns are judged on clicks and impressions, so budget keeps flowing to whatever produces the most of those, regardless of what it produces.",
      },
    ],
    capabilitiesTitle: "What we build",
    capabilities: [
      {
        title: "Omnichannel capture",
        description:
          "Web forms, email, calls, WhatsApp and social enquiries all land in one queue with the source intact, so nothing depends on somebody triaging an inbox.",
      },
      {
        title: "Pipeline design",
        description:
          "Stages, exit criteria, automation and probability weights defined with your sales team — not copied from a generic template.",
      },
      {
        title: "Quoting and proposals",
        description:
          "Branded quotes generated from approved price lists, with versioning, approval thresholds and one-click conversion to an invoice.",
      },
      {
        title: "Automation and follow-up",
        description:
          "Task creation, reminders, escalations and re-engagement sequences that run quietly in the background instead of relying on memory.",
      },
      {
        title: "Customer 360",
        description:
          "Conversations, quotes, invoices, documents and support history on a single record, so anyone picking up an account knows the full story.",
      },
      {
        title: "Revenue analytics",
        description:
          "Forecast accuracy, conversion by source and pipeline velocity, without the manual report preparation that usually goes with it.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Multi-stage pipeline management",
      "Automatic lead routing and scoring",
      "Quote, proposal and e-signature flow",
      "Shared email and enquiry inbox",
      "Territory and commission rules",
      "Task, calendar and activity automation",
      "Custom objects and fields",
      "Dunning, renewal and reactivation workflows",
      "Sales forecasting dashboards",
      "Complete activity history and audit trail",
      "Two-way sync with your ERP or accounting package",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We map your sales process before we build stages",
        description:
          "If your real process has seven steps and the template has five, the software will teach your team to follow the software. We start from your seven.",
      },
      {
        title: "We make the first action obvious",
        description:
          "When an enquiry arrives, one person should know exactly what to do next. We design that moment carefully, because it decides whether the lead is still warm.",
      },
      {
        title: "We connect the CRM to your other systems",
        description:
          "Stock, pricing, credit limits and invoicing live elsewhere. The CRM reads from them rather than asking people to re-key the same information.",
      },
      {
        title: "We report on things that change decisions",
        description:
          "A dashboard nobody opens is a waste of effort. We agree the handful of numbers worth watching, and build the reporting around those.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "React / Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "SendGrid / Resend",
      "Microsoft Graph API",
      "WhatsApp Business API",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "B2B sales teams",
        description:
          "Distributors and manufacturers who sell through named accounts, territories and negotiated pricing.",
      },
      {
        title: "Lead-response operations",
        description:
          "Businesses where speed of first contact decides whether the enquiry converts at all.",
      },
      {
        title: "Customer service and retention",
        description:
          "Support tickets, renewals and satisfaction surveys attached to the same record your sales team uses.",
      },
      {
        title: "Franchise or multi-brand networks",
        description:
          "Networks where each outlet keeps its own customers but the centre needs a consolidated view.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "B2B sales platform",
        description:
          "A CRM for a distributor with territory ownership, approval-based discounting and automated reorder reminders for contracted accounts.",
      },
      {
        title: "Lead response engine",
        description:
          "Every website enquiry acknowledged within minutes and routed to the right owner, with a measurable path from first contact to signed order.",
      },
      {
        title: "Customer service CRM",
        description:
          "Support tickets, renewals and satisfaction surveys attached to the same customer record used by the sales team.",
      },
    ],
    faqs: [
      {
        question: "Is a custom CRM worth it when Salesforce or HubSpot exists?",
        answer:
          "Often, yes — but it depends on where the friction is. If your team will use a standard platform happily, we would rather configure that well than replace it. Custom CRM work earns its place when your customers, pricing or approval rules are genuinely unusual, when the standard platform cannot talk to your other systems, or when the licence cost per seat has become the biggest line in the software budget.",
      },
      {
        question: "Will the team actually use it?",
        answer:
          "Adoption is a design problem, not a training problem. We design the daily actions to take seconds, keep the number of fields low, and make the CRM the easiest place to find what you need. Teams that were previously managing things in spreadsheets usually adopt faster than expected once the spreadsheet has been replaced.",
      },
      {
        question: "Can it connect to our accounting or stock system?", answer: "Yes. Customer records, price lists, stock availability and credit limits are usually read from the system that already owns them, rather than copied into a second place where they will drift. We map the interfaces that exist, agree which direction data flows and what happens when a record changes, then build the integration with proper error handling and logging. If the target system does not expose an interface, a scheduled import or export usually works. The result is that nobody maintains the same customer or price list twice.",
      },
      {
        question: "Can you migrate our existing contacts?", answer: "Yes, and it is included rather than billed as an extra. We clean and import your existing records as part of the project, and we show you what was merged, what was rejected and why, so the first month does not start with an argument about missing or duplicated data. We work in a staging area first, check counts and totals against the source, and keep the original export until you have signed off. For very large datasets we agree the batch plan and the point at which we move from test runs to the live import.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "6 – 12 weeks" },
      { label: "Integrations", value: "Email, telephony, ERP, accounting" },
      { label: "Migration", value: "Legacy contact import included" },
    ],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    navLabel: "Mobile App Development",
    short:
      "iOS and Android applications built for teams who do their real work away from a desk.",
    tagline: "Your business, working in their pocket.",
    heroTitle: "Mobile App Development",
    heroIntro:
      "Some of your customers and most of your staff do not sit at a desk. We build mobile applications for exactly that situation — field engineers capturing evidence, sales reps working from a customer site, customers booking from a queue. One codebase where possible, native where it matters, and built to keep working when the signal drops.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A hand holding a smartphone showing an application interface",
    accent: "cyan",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "Staff are using spreadsheets on their phones",
        description:
          "Someone exports a list, edits it on a phone, and sends it back. It works until it does not, and then the business has no record of what happened.",
      },
      {
        title: "The website was made to work on a phone",
        description:
          "A responsive website squeezed into an app shell is genuinely frustrating for people doing physical work one-handed, outdoors, in a hurry.",
      },
      {
        title: "Field teams are offline for hours",
        description:
          "Warehouses, sites and rural areas lose signal constantly, and an app that fails without connectivity sends people back to paper.",
      },
      {
        title: "Two teams, two versions, two sets of bugs",
        description:
          "An iOS build and an Android build maintained separately doubles the work for every fix and doubles the number of places a defect hides.",
      },
      {
        title: "Nobody uses the app after the first week",
        description:
          "The app asks for information the user already entered somewhere else, so it becomes a chore rather than a shortcut.",
      },
    ],
    capabilitiesTitle: "What we build",
    capabilities: [
      {
        title: "Product and platform strategy",
        description:
          "We decide whether an app is genuinely the right answer, which platforms you need, and what the app should do that the web version cannot.",
      },
      {
        title: "Interface and interaction design",
        description:
          "Interfaces designed for thumbs, one-handed use, bright sunlight and gloves — then checked on the devices your team actually carries.",
      },
      {
        title: "Cross-platform and native engineering",
        description:
          "React Native or Flutter where it fits, native Swift and Kotlin where performance or platform integration demands it, with a shared backend either way.",
      },
      {
        title: "Offline-first engineering",
        description:
          "Local storage, background sync and conflict handling, so a job completed without signal is not lost when the connection returns.",
      },
      {
        title: "Backend and integrations",
        description:
          "APIs, authentication, push notifications and connections to the ERP, CRM or field systems the app sits on top of.",
      },
      {
        title: "Store release and support",
        description:
          "Store submission, release management, crash monitoring and a feedback loop with the people using it every day.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "iOS and Android from one codebase",
      "Offline capture with background sync",
      "Push notifications and deep linking",
      "Photo, video and signature capture",
      "GPS, barcode and NFC scanning",
      "Biometric login and secure local storage",
      "Role-based access and device management",
      "Crash reporting and analytics",
      "App Store and Play Store submission",
      "Over-the-air updates where the platform allows",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We check the conditions before the features",
        description:
          "Where the app will be used, on what device, with what signal and with gloves on. We design around the reality rather than the ideal.",
      },
      {
        title: "We test on real hardware early",
        description:
          "Emulators are useful but they are not a three-year-old phone with a cracked screen. Real devices go into the project from week two.",
      },
      {
        title: "We start with the core loop",
        description:
          "One job, done properly, end to end — usually capture and submit. Only when that is solid do we add the surrounding features.",
      },
      {
        title: "We plan for the second release",
        description:
          "The first version teaches us what your users actually do. We build the platform so that what we learn can be shipped without a rewrite.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "React Native",
      "Expo",
      "Flutter",
      "Swift / SwiftUI",
      "Kotlin / Jetpack Compose",
      "TypeScript",
      "Node.js APIs",
      "PostgreSQL",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Field service",
        description:
          "Engineers and technicians who need job details, parts, photos and a customer signature without returning to a vehicle.",
      },
      {
        title: "Sales in the field",
        description:
          "Order taking, quoting and stock checks for sales representatives working from customer sites.",
      },
      {
        title: "Customer-facing booking",
        description:
          "Apps for reservations, appointments and orders for customers who would rather not open a browser.",
      },
      {
        title: "Internal operations",
        description:
          "Warehouse picking, delivery confirmation and stock counts, replacing printed paperwork at the source.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Offline field toolkit",
        description:
          "An application for engineers that captures job details and photographic evidence with no connection, syncing automatically later.",
      },
      {
        title: "Customer booking app",
        description:
          "A reservation and add-on flow built for one-handed use, integrated with the same availability engine as the website.",
      },
      {
        title: "Warehouse scanning app",
        description:
          "Barcode-driven picking and dispatch with device-level scanning support, built to work in bright, noisy warehouse conditions.",
      },
    ],
    faqs: [
      {
        question: "Should we build a native app or use the website?",
        answer:
          "If customers need to be reminded to come back, work offline, scan things or use device sensors such as camera and GPS, an app earns its place. If the only requirement is to view information or submit a form, a well-built responsive website is cheaper and easier to maintain. We will tell you which one you need, including when the answer is the website.",
      },
      {
        question: "How long does a mobile app take?", answer: "A focused application with a clear core function usually takes eight to twelve weeks from brief to store submission, including design, build, internal testing, a short field trial and the submission and review process at each store. Apps with substantial back-end work, several integrations or hardware features take longer, and we will give you a range once we understand the scope. We would also rather build one version people use than two versions sitting on a store shelf, so we often launch with a single platform first and add the second once the first is proven.",
      },
      {
        question: "Will it work without internet?", answer: "Yes. We build mobile applications offline-first by default when the work involves field teams, drivers, site visits or anywhere the connection is unreliable. Data is captured on the device and synchronised when the connection returns, and conflicts are resolved by a rule we agree with you in advance rather than by whichever device happened to sync last. Nothing is lost in the meantime. We also give you a realistic view of what does and does not work offline, so nobody expects a screen that genuinely needs a live server response while out of range.",
      },
      {
        question: "Do we need both iOS and Android?", answer: "It depends on your users rather than on us. We will look at your audience, the devices your own team carries and the devices your customers own, and recommend starting with the platform that matters. For internal tools used by a company-issued fleet that is often a single platform. For anything customer-facing, both are usually expected, and cross-platform development keeps the two versions consistent in behaviour and appearance while keeping the cost and the maintenance effort lower than building them separately.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "8 – 14 weeks" },
      { label: "Platforms", value: "iOS and Android from one codebase" },
      { label: "Included", value: "Store submission and release management" },
    ],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    navLabel: "E-commerce Development",
    short:
      "Storefronts, checkouts and catalogue systems built for speed, honest product content and accurate stock.",
    tagline: "A storefront that sells while you sleep.",
    heroTitle: "E-commerce Development",
    heroIntro:
      "Online selling is mostly a matter of removing doubt. People need to understand the product, trust the delivery date, and complete checkout without being asked the same question twice. We build stores where the catalogue is genuinely browsable, the checkout is short, and stock stays accurate whether the order comes from the website, a marketplace or a phone.",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A modern retail store interior with neatly arranged product displays",
    accent: "lime",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "The site is slow on a phone",
        description:
          "Most traffic is mobile and most revenue is lost on mobile. A slow storefront does not lose visitors gradually — it loses them in the first three seconds.",
      },
      {
        title: "Customers abandon at the payment step",
        description:
          "The checkout asks for information they already gave, forces an account, or offers delivery dates nobody can meet.",
      },
      {
        title: "Product pages do not answer questions",
        description:
          "Customers leave to search for specifications, then return to a competitor who answered them. The traffic was never really yours to keep.",
      },
      {
        title: "Stock is wrong in at least one channel",
        description:
          "The website, the marketplace and the warehouse disagree. Overselling, cancellations and unhappy customers follow.",
      },
      {
        title: "Adding a product is a task",
        description:
          "Merchandising requires a developer, so the range stops moving and the catalogue slowly becomes a museum.",
      },
    ],
    capabilitiesTitle: "What we build",
    capabilities: [
      {
        title: "Storefront design system",
        description:
          "A component system covering product, collection, editorial and campaign surfaces, so new pages look right and can be built in hours.",
      },
      {
        title: "Catalogue and search",
        description:
          "Product data modelled properly, with search relevance, filtering and sorting tuned for how your customers actually look for things.",
      },
      {
        title: "Checkout engineering",
        description:
          "A short, resilient checkout with address lookup, multiple payment methods, saved details for returning customers and clear recovery from errors.",
      },
      {
        title: "Stock and order management",
        description:
          "Real-time stock shared across your channels, with reservations, back-order handling and a fulfilment flow that matches your warehouse.",
      },
      {
        title: "Payments and compliance",
        description:
          "Payment provider integration, tax handling by destination, and the customer-facing policies the law and your payment provider expect.",
      },
      {
        title: "Performance and launch",
        description:
          "Image delivery, caching and edge rendering tuned so the store performs on mid-range phones and holds together during peaks.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Product, collection and campaign templates",
      "Faceted search and filtering",
      "Cart, saved items and wishlists",
      "Multi-step or single-page checkout",
      "Cards, wallets and buy-now-pay-later",
      "Guest checkout as standard",
      "Real-time stock and reservations",
      "Order tracking and customer accounts",
      "Tax, shipping and policy configuration",
      "Abandoned basket recovery",
      "Performance budget and monitoring",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We watch people shop before we build",
        description:
          "Session recordings and simple usability sessions tell us where people hesitate. We fix those before adding features.",
      },
      {
        title: "We design the product page, not just the listing",
        description:
          "Product pages have to answer the questions that otherwise send people to a search engine. That work is usually more valuable than any feature we could add.",
      },
      {
        title: "We make the checkout boring",
        description:
          "No clever tricks. Clear totals, no surprise costs, sensible defaults, and an honest delivery date. Boring checkouts convert.",
      },
      {
        title: "We test under load before launch",
        description:
          "A sale is the worst time to discover a checkout problem. We rehearse the peak before the peak arrives.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Stripe / Razorpay / PayPal",
      "Shopify Storefront API",
      "PostgreSQL",
      "Redis caching",
      "Edge CDN",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Direct-to-consumer brands",
        description:
          "Brands selling their own product where the store is the main customer relationship.",
      },
      {
        title: "Multi-channel retailers",
        description:
          "Businesses selling through a website, a marketplace and physical stores that need one stock picture.",
      },
      {
        title: "Made-to-order sellers",
        description:
          "Businesses where every order is different — configuration, deposits, scheduled fulfilment and clear customer expectations.",
      },
      {
        title: "Subscription and repeat purchase",
        description:
          "Stores built around recurring orders, with plan management, customer self-service and churn visibility.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Storefront rebuild",
        description:
          "A slow mobile storefront rebuilt around product clarity and speed, with a checkout reduced to the minimum viable steps.",
      },
      {
        title: "Multi-channel catalogue",
        description:
          "A shared product and stock model across a website and two marketplaces, removing overselling and manual stock transfers.",
      },
      {
        title: "Bespoke product configurator",
        description:
          "A made-to-order flow with options, deposits and scheduled production, giving customers a realistic delivery date at checkout.",
      },
    ],
    faqs: [
      {
        question: "Should we use Shopify or build something custom?",
        answer:
          "Shopify is an excellent choice when your catalogue is straightforward and the standard checkout and themes meet your needs — and it gets you trading quickly. A custom store earns its cost when your products are complex, your pricing or stock rules are unusual, your brand needs a design the templates cannot reach, or when you need to connect several back-end systems in a specific way. We work with both, and we will recommend the option that gets you the result rather than the one that gets us the most interesting project.",
      },
      {
        question: "How long does an online store take?", answer: "A focused store with a straightforward catalogue usually takes six to ten weeks from brief to launch. Custom design work, multi-channel stock, complex shipping and tax rules, or integrations with an ERP or warehouse system push that out, usually to twelve to sixteen weeks. The variable that most often changes the estimate is not the number of products but how many systems the order touches, so we map your catalogue, payments, shipping and stock in the first conversation and give you a realistic range based on that.",
      },
      {
        question: "Can you connect our existing stock system?", answer: "Yes. Most established retailers already have stock somewhere reliable, whether that is an ERP, a warehouse system or a marketplace, so we connect to that and treat it as the source of truth. The website reads availability and writes orders back, and the store never becomes a second place where stock numbers live. Where the source system only provides exports, we use a scheduled exchange with reconciliation. We also plan for the awkward cases in advance, because partial refunds, split shipments and returns are where stock integrations usually break first.",
      },
      {
        question: "How do you handle payments for international customers?", answer: "We integrate the payment providers your customers actually use in each market, configure tax and shipping by destination, and check the customer-facing policies your provider and the relevant law require before launch. That includes what your customers must be told at the point of payment, how refunds and chargebacks are handled, and which currencies you can settle in. We avoid building a payment flow around a single provider when your buyers do not use it. You keep the merchant relationship and the funds; we build the integration and the parts that make money movement less confusing.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "6 – 16 weeks" },
      { label: "Platforms", value: "Custom build or Shopify headless" },
      { label: "Included", value: "Load testing and launch support" },
    ],
  },
  {
    slug: "cloud-solutions",
    name: "Cloud Solutions",
    navLabel: "Cloud Solutions",
    short:
      "Migration, infrastructure and delivery automation that keep your platform fast, secure and available.",
    tagline: "Infrastructure you stop having to worry about.",
    heroTitle: "Cloud Solutions",
    heroIntro:
      "Cloud is often sold as a way of spending less money. Sometimes it is. More often the real gain is that releases stop being frightening, that you know where your data is, and that a failure at 2am does not depend on one person being awake. We plan, migrate and operate infrastructure with those outcomes in mind, and we keep every step reversible.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Abstract view of global network connections across a dark surface",
    accent: "cyan",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "Servers that are too big and too fragile",
        description:
          "Hardware sized for a peak two years ago, running everything in production, with no monitoring beyond whether it is switched on.",
      },
      {
        title: "Deployments need a manual step and a late evening",
        description:
          "Releases depend on one person remembering the sequence. Something breaks, and the fix is another manual step.",
      },
      {
        title: "Nobody can answer where the data is",
        description:
          "Which database holds customer records, which copies are backups, who can reach them, and whether any of it is in a region you have a legal reason to avoid.",
      },
      {
        title: "Traffic spikes take the site down",
        description:
          "A campaign lands, the site falls over, and the opportunity disappears along with the traffic.",
      },
      {
        title: "Compliance was never engineered in",
        description:
          "Audit requirements arrive after the platform is built, and every requirement turns into an urgent piece of work.",
      },
    ],
    capabilitiesTitle: "What we do",
    capabilities: [
      {
        title: "Readiness assessment",
        description:
          "A practical review of your applications, data flows, licensing and dependencies, ending in a costed plan you can act on rather than a diagram.",
      },
      {
        title: "Architecture design",
        description:
          "Target architecture across compute, storage, networking, identity and observability, sized for your real traffic.",
      },
      {
        title: "Migration with rehearsals",
        description:
          "Phased migration with practice runs, verified reconciliation and a rollback path for every stage.",
      },
      {
        title: "Automated delivery",
        description:
          "Build, test and release pipelines with preview environments, proper secret management and a rollback that is one command.",
      },
      {
        title: "Security and compliance",
        description:
          "Identity-first access, encryption in transit and at rest, patching, vulnerability scanning and logs somebody can actually audit.",
      },
      {
        title: "Managed operations",
        description:
          "Monitoring, incident response, cost review and capacity planning delivered as an ongoing service or handed over with proper documentation.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Cloud readiness and cost assessment",
      "Migration strategy and execution",
      "Containerisation and orchestration",
      "CI/CD pipelines with preview environments",
      "Infrastructure as code",
      "Backup, disaster recovery and failover",
      "Identity, access and secrets management",
      "Monitoring, alerting and on-call runbooks",
      "Load testing and performance tuning",
      "Cost monitoring and spend governance",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We start with what breaks today",
        description:
          "The audit is built around your incidents, not a checklist. If the real problem is a nightly job that fails silently, that is what we design around.",
      },
      {
        title: "We migrate one thing at a time",
        description:
          "Big-bang migrations are where projects go wrong. Each piece moves, is verified, and can be put back before the next one moves.",
      },
      {
        title: "We automate the boring parts immediately",
        description:
          "Backups, patching and certificate renewal are automated early, so the foundation is solid before anything complicated is built on it.",
      },
      {
        title: "We leave you able to run it",
        description:
          "Infrastructure as code, documented runbooks and a handover session, so your team is not dependent on us to keep the lights on.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "GitLab CI",
      "Nginx",
      "Prometheus / Grafana",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Platform consolidation",
        description:
          "A patchwork of servers and providers brought together into a managed, monitored platform.",
      },
      {
        title: "Resilience programmes",
        description:
          "Documented, tested recovery processes that turn an untested setup into something the business can rely on.",
      },
      {
        title: "Release acceleration",
        description:
          "Automated pipelines that shorten the distance between a commit and a live change.",
      },
      {
        title: "Cost and capacity control",
        description:
          "Spend visibility and right-sizing, so infrastructure cost stops being a surprise at the end of the month.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Platform consolidation",
        description:
          "Eleven servers across three providers were consolidated into a managed container platform with automated deploys and unified monitoring.",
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
    faqs: [
      {
        question: "Will moving to the cloud actually reduce our costs?",
        answer:
          "Sometimes, and not always. Moving a stable workload without changing how it is used rarely saves much, and sometimes costs more once the cloud overheads are counted. Where the savings usually come from is retiring unused capacity, right-sizing, better utilisation and removing the hardware refresh cycle. Our assessment gives you a costed answer before you commit, including the case where staying put is the better decision.",
      },
      {
        question: "How do we avoid a failed migration?", answer: "By never doing it in one step. We rehearse each phase, verify the data afterwards, keep a rollback path and migrate the least critical component first, so the old system stays available until the new one has proved itself. Before any cut-over we agree a checklist and a point of no return, run a full rehearsal on a copy of production data, and compare totals against the source until they agree. If anything looks wrong we stop and roll back while the old system is still there. A planned rollback is not a failure; it is why the plan works.",
      },
      {
        question: "Do you provide 24/7 monitoring?", answer: "We can, as an ongoing managed service with defined response times and a named on-call rotation. Plenty of clients prefer business-hours cover with proper alerting, which is usually better value for their size. What we recommend is based on your actual risk profile rather than on a package: how quickly an outage would cost you money, whether anyone is awake to notice, and what your recovery time objective really is. We will say plainly when round-the-clock cover is not worth the cost, and what we would monitor on your behalf instead.",
      },
      {
        question: "Can you work with our current provider?", answer: "Yes. We are not attached to a single cloud provider, and we will work with whichever one you are on if it is the right fit, because sometimes the most useful thing we can do is help you stay where you are and fix what is wrong with it rather than move you to a platform we happen to prefer. We will review your current setup for cost, reliability and security, and explain the trade-offs before recommending a change. If a migration is justified we plan it properly, and if it is not, we will say so.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "4 – 12 weeks" },
      { label: "Engagement", value: "Project or ongoing retainer" },
      { label: "Coverage", value: "Business hours or 24/7" },
    ],
  },
  {
    slug: "it-support",
    name: "IT Support and Technical Services",
    navLabel: "IT Support & Technical Services",
    short:
      "Dependable helpdesk, monitoring, maintenance and security cover for teams that cannot afford to stop.",
    tagline: "Support that answers, and answers quickly.",
    heroTitle: "IT Support and Technical Services",
    heroIntro:
      "Technology only earns its cost while it keeps working. We provide structured support cover — a real intake channel, monitoring that reaches a human, patching and backups that actually happen, and security hygiene that does not drift. Engineers join your systems before they need to fix them, so nothing depends on one person's memory.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "An engineer working on technical equipment in a workshop",
    accent: "lime",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "The only person who understands the system is one person",
        description:
          "When they are on leave, ill, or simply busy, the organisation has no way to answer a basic technical question.",
      },
      {
        title: "Urgency is decided by volume",
        description:
          "Without agreed response times, whether something gets fixed today depends on how loudly it is raised rather than how much it costs.",
      },
      {
        title: "Backups exist but have never been tested",
        description:
          "The backup job reports success every night. Nobody has ever restored from it, which means its success is not evidence of anything.",
      },
      {
        title: "Security updates are postponed indefinitely",
        description:
          "Every deferral seems reasonable on its own. Together they are how an organisation ends up exposed.",
      },
      {
        title: "Licences and renewals are managed by surprise",
        description:
          "Nobody is tracking what is due, so something renews automatically at a price nobody agreed to.",
      },
    ],
    capabilitiesTitle: "What we cover",
    capabilities: [
      {
        title: "Service desk",
        description:
          "A structured intake channel with tiered response targets and a knowledge base that turns repeat issues into permanent fixes rather than repeat tickets.",
      },
      {
        title: "Monitoring and alerting",
        description:
          "Proactive monitoring of servers, endpoints, websites and critical services, with alerts routed to an engineer who can act on them.",
      },
      {
        title: "Patching and maintenance",
        description:
          "Scheduled, tested maintenance windows for operating systems, dependencies and third-party services, each with a rollback plan.",
      },
      {
        title: "Backup and recovery",
        description:
          "Automated, encrypted, off-site backups with scheduled restore drills, so recovery is a rehearsed procedure rather than a hope.",
      },
      {
        title: "Security operations",
        description:
          "Endpoint protection, access reviews, vulnerability scanning and practical security guidance for the people who use the systems.",
      },
      {
        title: "Asset and vendor management",
        description:
          "A current inventory of hardware, software and licences with renewal tracking, so nothing is paid for twice or missed entirely.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Tiered helpdesk with agreed response targets",
      "Remote monitoring and alerting",
      "Patch and update management",
      "Backup verification and restore drills",
      "Endpoint protection and hardening",
      "User onboarding and offboarding",
      "Asset, licence and renewal tracking",
      "Third-party vendor coordination",
      "Incident reporting and post-mortems",
      "Documented runbooks and escalation paths",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We start by documenting what you have",
        description:
          "A current, accurate inventory of systems, accounts, licences and dependencies. Almost every support problem traces back to a gap in this picture.",
      },
      {
        title: "We agree what fast actually means",
        description:
          "Response targets are set per severity, in writing, so nobody has to argue about urgency during an incident.",
      },
      {
        title: "We fix the cause, not the ticket",
        description:
          "A ticket that closes because someone rebooted something is not a fix. We look for the reason it happened and remove it where we reasonably can.",
      },
      {
        title: "We review with you regularly",
        description:
          "A short monthly review of what broke, what changed and what we would do differently. Support should get quieter over time, not louder.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Microsoft 365",
      "Google Workspace",
      "Windows Server",
      "Linux",
      "Veeam",
      "CrowdStrike / Defender",
      "Zabbix / Nagios",
      "Sophos / FortiGate",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Small and medium businesses",
        description:
          "Organisations that need cover and accountability but not a full-time IT department.",
      },
      {
        title: "Multi-site teams",
        description:
          "Businesses with offices, stores or sites spread out, where the distance from a technician is a real issue.",
      },
      {
        title: "Startups",
        description:
          "Teams that need an experienced IT function without a full-time hire, and without losing control of their accounts and devices.",
      },
      {
        title: "Regulated organisations",
        description:
          "Businesses whose clients require documented processes, tested backups and evidence of security review.",
      },
    ],
    examplesTitle: "Recent work of this type",
    examples: [
      {
        title: "Support desk for a multi-site team",
        description:
          "A single intake channel with defined response times replaced ad-hoc personal contact, giving leadership visibility of recurring issues.",
      },
      {
        title: "Security clean-up",
        description:
          "Access reviews, enforced multi-factor authentication and a maintained patch baseline brought a client back to a defensible standard.",
      },
      {
        title: "Recovery confidence",
        description:
          "Scheduled restore drills across servers and cloud services turned backups from a checkbox into a tested, working safety net.",
      },
    ],
    faqs: [
      {
        question: "How quickly will you respond?",
        answer:
          "It depends on the contract, and it is written down before we start. A typical business-hours agreement is one hour for critical issues and four working hours for everything else, with 24/7 cover available where the business genuinely cannot absorb an outage. We will not commit to a response time we cannot staff.",
      },
      {
        question: "Can you support software you did not build?", answer: "Yes, and most of what we support was built by somebody else. We start by assessing the system honestly, documenting what we find, and being candid about what we would change and what is best left alone. We do not take on anything we cannot responsibly maintain, which usually means code we can read, a database we can query, and access to the deployment pipeline or the people who hold it. If the foundation is too weak to support safely, we will tell you early, because discovering that during an incident is much worse than finding it during a review.",
      },
      {
        question: "Do you handle onboarding and offboarding?", answer: "Yes, and it is one of the most valuable things support covers. New starters get the accounts and access they need on day one, with the right level of permission and nothing more. Leavers lose access immediately, including shared credentials and mobile tokens, and the record of who held what is kept for audit. That single process prevents more security incidents than most technical controls ever will. We can also run periodic access reviews for client environments, so access nobody needs any more quietly disappears instead of accumulating.",
      },
      {
        question: "Is support charged by the hour?", answer: "Both models work, and the right choice depends on how predictable your demand is. Hourly is straightforward for occasional needs such as a question, a small fix or a piece of advice. A monthly retainer reserves a defined amount of engineering time, fixes response targets and usually costs less overall for a team running a live system. A third option is a block of prepaid hours for a known piece of work. We will recommend whichever is more predictable for you rather than whichever earns us most, and we will tell you if the cheapest option is a fixed fee.",
      },
    ],
    delivery: [
      { label: "Response targets", value: "From 1 hour for critical issues" },
      { label: "Coverage", value: "Business hours or 24/7" },
      { label: "Reporting", value: "Monthly review included" },
    ],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    navLabel: "SEO Services",
    short:
      "Technical, on-page and content work that earns search visibility you can measure in enquiries.",
    tagline: "Be found for the work you want.",
    heroTitle: "SEO Services",
    heroIntro:
      "Search work falls into two halves, and most agencies only do one of them. There is the technical foundation — how fast the site is, whether search engines can read it, whether the pages are structured sensibly. Then there is the content and authority that decides whether you rank for the terms your buyers use. We do both, and we report on enquiries rather than rankings.",
    image:
      "https://images.unsplash.com/photo-1573883431205-98b5f10aaedb?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A workspace with search results visible on a laptop screen",
    accent: "blue",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "The site ranks for its own name and almost nothing else",
        description:
          "Which means the site only appears when someone already knows about you — so search is contributing very little to new business.",
      },
      {
        title: "Competitors outrank you with worse content",
        description:
          "They are not better. They are simply better organised, better linked internally and better supported by content that answers real questions.",
      },
      {
        title: "A migration quietly destroyed your rankings",
        description:
          "A new site went live, the redirects were wrong, and traffic that had taken years to build disappeared over a few weeks.",
      },
      {
        title: "Local customers cannot find you",
        description:
          "The business is right there, but there is no location page, no map presence and no consistency across the directories that matter.",
      },
      {
        title: "Reporting shows traffic, never enquiries",
        description:
          "A dashboard full of impressions and clicks, with no view of whether any of it produced business.",
      },
    ],
    capabilitiesTitle: "What we do",
    capabilities: [
      {
        title: "Technical audit",
        description:
          "Crawl, indexation, Core Web Vitals, structured data and internal linking, analysed against the pages that actually matter for your business.",
      },
      {
        title: "Information architecture",
        description:
          "Keyword and intent research that produces a site structure both search engines and human readers can follow without getting lost.",
      },
      {
        title: "On-page optimisation",
        description:
          "Titles, headings, metadata, internal links, image alt text and schema applied across the priority templates and pages.",
      },
      {
        title: "Content production",
        description:
          "Briefs, drafting and editorial review for pages that answer the questions buyers ask before they ever contact a supplier.",
      },
      {
        title: "Local and international targeting",
        description:
          "Location pages, Google Business Profiles and hreflang configuration for businesses trading in more than one country.",
      },
      {
        title: "Authority building",
        description:
          "Digital PR, resource outreach and partner placements — links earned by being useful, never bought.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Full technical audit and remediation plan",
      "Keyword and search intent research",
      "Metadata, canonical tags and schema markup",
      "Internal link architecture",
      "Content briefs and editorial production",
      "Local SEO and Google Business Profile",
      "International targeting and hreflang",
      "Migration safety and redirect mapping",
      "Backlink analysis and outreach",
      "Rank, traffic and enquiry reporting",
      "Search Console and analytics setup",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We fix what blocks the others",
        description:
          "Technical problems quietly cap everything else, so those come first. Content written on a slow, badly structured site is money spent at a discount.",
      },
      {
        title: "We write for the questions buyers ask",
        description:
          "Not for the phrases that are easy to rank for. The pages that bring enquiries are the ones that answer a real question.",
      },
      {
        title: "We set expectations honestly",
        description:
          "Search takes time, and anyone promising page one next month is selling something. We give you a monthly view of movement, what we changed and what we expect next.",
      },
      {
        title: "We report on enquiries",
        description:
          "Rankings are a proxy. Every report we send connects the work to leads, sessions and, where tracking allows, the revenue they produced.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Google Search Console",
      "GA4 / Plausible",
      "Ahrefs / Semrush",
      "Screaming Frog",
      "PageSpeed Insights",
      "Schema.org",
      "Next.js metadata API",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "Service businesses",
        description:
          "Companies competing for the same commercial terms as everyone else in their market.",
      },
      {
        title: "Multi-location businesses",
        description:
          "Groups with several offices or stores that need each location found locally.",
      },
      {
        title: "International expansion",
        description:
          "Businesses entering new markets who need a presence in a language they do not write.",
      },
      {
        title: "Platform migrations",
        description:
          "Organisations changing CMS or framework who need their existing visibility protected through the change.",
      },
    ],
    examplesTitle: "Recent work of this type",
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
    faqs: [
      {
        question: "How long before we see results?",
        answer:
          "Technical improvements often show within four to six weeks, because they change how quickly and how well the site is read. Content and authority take longer — three to six months before organic enquiry volume moves in a meaningful way. Anyone promising page one in a month is telling you something that will not happen.",
      },
      {
        question: "Do you write the content or do we?", answer: "Either. Many clients have writers, and our job there is to brief them properly, structure the content so it works on the page, edit for clarity and consistency, and check it against the search intent we agreed. Others have nobody available, and there we research the subject, draft the pages and walk them through with the people who know the business best. The important part is the same in both cases: someone with real knowledge reviews the final copy before it goes live, because accuracy matters more than polish.",
      },
      {
        question: "Will you guarantee first-page rankings?", answer: "No, and you should be cautious about anyone who does. Rankings depend on your competitors, your market and the search engine's own decisions, none of which we control, and no honest agency can promise a position. What we do guarantee is the work: the technical fixes, the content, the internal linking structure and the reporting, done properly and on a consistent schedule. We will also tell you when we think you should stop investing in a keyword and put the effort elsewhere, because chasing terms that cannot move for you wastes your budget.",
      },
      {
        question: "What happens if we stop working together?", answer: "Everything stays with you. The content, the configuration, the analytics, the accounts and the documentation are yours, and we document the setup so another agency can pick it up without a difficult handover. We will provide a full export in an open format and, if you want it, a handover call with the people taking over. Search is a long-term investment, and we would rather you could leave cleanly and come back if you want to than feel trapped by a dependency you cannot exit.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "Three-month initial cycle" },
      { label: "Reporting", value: "Monthly review and live dashboard" },
      { label: "Content", value: "Optional ongoing production" },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    navLabel: "Digital Marketing",
    short:
      "Campaign strategy, paid media and content that connect spend directly to qualified pipeline.",
    tagline: "Marketing spend you can defend in a board meeting.",
    heroTitle: "Digital Marketing",
    heroIntro:
      "Marketing problems are rarely solved by spending more. They are usually solved by knowing who you are talking to, choosing the channels that actually reach them, and being honest about what each campaign produced. We build campaigns around a commercial argument, test properly rather than guessing, and report in terms of pipeline rather than impressions.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A marketing team reviewing campaign performance on a screen",
    accent: "magenta",
    problemsTitle: "What tends to be going wrong",
    problems: [
      {
        title: "Traffic goes up and revenue does not",
        description:
          "More visitors, same customers. The traffic was never the problem, and buying more of it has made things worse.",
      },
      {
        title: "Creative was never tested against a hypothesis",
        description:
          "Several versions went live, the best-looking one won, and nobody knows whether it was actually better or simply first.",
      },
      {
        title: "Reporting flatters the campaign",
        description:
          "Impressions, reach and clicks look good in a slide. The sales team says the leads are unqualified, which is also true.",
      },
      {
        title: "The website loses the traffic once it arrives",
        description:
          "Attention is bought carefully and then handed to a landing page that asks for too much or says too little.",
      },
      {
        title: "Marketing and sales define a lead differently",
        description:
          "Marketing reports on leads, sales works on opportunities, and the two numbers are never reconciled.",
      },
    ],
    capabilitiesTitle: "What we do",
    capabilities: [
      {
        title: "Positioning and messaging",
        description:
          "A clear account of who you are for, what you replace and why you are the better choice — the basis every channel then executes against.",
      },
      {
        title: "Channel strategy",
        description:
          "Search, social, email and paid placements selected on where your audience actually is and what they are ready to buy, not on what is fashionable.",
      },
      {
        title: "Campaign execution and testing",
        description:
          "Structured testing of audiences, creative and landing pages, with disciplined budget pacing and a written record of what we learned.",
      },
      {
        title: "Landing pages and conversion design",
        description:
          "Purpose-built landing experiences with a clear proposition, honest proof and a short path to enquiry.",
      },
      {
        title: "Marketing automation",
        description:
          "Lifecycle email, segmentation and lead scoring that nurtures prospects without anybody doing list work by hand.",
      },
      {
        title: "Attribution and reporting",
        description:
          "Measurement tied to qualified pipeline, so budget moves towards what demonstrably works and away from what merely looks busy.",
      },
    ],
    featuresTitle: "Included as standard",
    features: [
      "Go-to-market and positioning workshops",
      "Paid search and paid social",
      "Email marketing and lifecycle automation",
      "Content and creative production",
      "Conversion rate optimisation",
      "Landing page design and build",
      "Audience segmentation and lead scoring",
      "Tagging, tracking and attribution setup",
      "Budget planning and pacing",
      "Monthly performance reviews",
    ],
    approachTitle: "How we work",
    approach: [
      {
        title: "We agree what a lead is worth first",
        description:
          "Before any spend, we agree what counts as a qualified enquiry and what it is worth. Without that, every number afterwards is decorative.",
      },
      {
        title: "We run small tests before big budgets",
        description:
          "We validate the message and the audience with a modest budget, then scale what works. Spending heavily on an untested idea is the most expensive way to learn.",
      },
      {
        title: "We fix the landing page before buying more traffic",
        description:
          "Almost always there is more to gain from the page than the ad. We look there before we increase spend.",
      },
      {
        title: "We tell you when to stop",
        description:
          "A campaign that has stopped generating enquiries should be paused, whatever the contract says about minimum spend.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "Google Analytics 4",
      "HubSpot / Mailchimp",
      "Semrush",
      "Looker Studio",
      "Figma",
    ],
    applicationsTitle: "Where this gets used",
    applications: [
      {
        title: "B2B lead generation",
        description:
          "Companies selling to a small number of larger organisations who need named accounts reached directly.",
      },
      {
        title: "E-commerce growth",
        description:
          "Retailers with a store that converts reasonably well and need more of the right traffic.",
      },
      {
        title: "Market entry",
        description:
          "Businesses entering a new country who need to test a proposition and a channel before committing properly.",
      },
      {
        title: "Retention and reactivation",
        description:
          "Organisations with an existing customer base worth more attention than they are currently getting.",
      },
    ],
    examplesTitle: "Recent work of this type",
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
          "Tested landing pages and simplified forms increased the rate at which existing traffic turned into qualified enquiries.",
      },
    ],
    faqs: [
      {
        question: "What budget do we need?",
        answer:
          "It depends entirely on the market and how quickly you want to learn. A meaningful test usually needs enough spend to generate a statistically useful result within a few weeks, which for most B2B markets means a few thousand dollars rather than hundreds. We will tell you the minimum we would spend to learn something useful, rather than selling you a large budget up front.",
      },
      {
        question: "Do you require a long contract?", answer: "No. We run three-month cycles because that is long enough to learn something properly and short enough to change course if the business moves. Within a cycle the scope, price and deliverables are fixed and written down, so nobody has to renegotiate the basics every month. We would rather earn the next three months than lock you into a long agreement. If a longer contract makes sense for your procurement or funding, we are happy to sign one, provided the terms still work for you if the priorities change.",
      },
      {
        question: "Is media spend included in your fee?", answer: "No. You pay the media platforms directly and we invoice our own work. That means you can see exactly what the platform charged and exactly what we charged, with no margin hidden in the middle and no need to trust a blended number. It also means your accounts, your data and your relationship with the platforms stay with you, and you can move to another agency without transferring anything. We will help you set the accounts up correctly, define the campaign and reporting structure, and advise on budget allocation, but the spend is yours and it is itemised.",
      },
      {
        question: "Can you work with our in-house marketing team?", answer: "Yes, and quite often we do. We can lead strategy and production end to end, support an internal team with specialist work such as analytics, landing pages or technical SEO, or fill a narrow gap where you need extra hands. What matters is defining the split clearly at the start: who owns which part, who signs off, where the budget sits and what gets measured. Written down in the first week, that division of responsibility holds up. Left implicit, it tends to generate duplicated work and an argument about ownership later.",
      },
    ],
    delivery: [
      { label: "Typical timeline", value: "Three-month cycles" },
      { label: "Media spend", value: "Paid directly to platforms, no mark-up" },
      { label: "Reporting", value: "Live dashboard plus monthly review" },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
