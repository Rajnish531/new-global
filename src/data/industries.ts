import type { Accent } from "./services";

export type Industry = {
  slug: string;
  name: string;
  navLabel: string;
  short: string;
  headline: string;
  intro: string;
  image: string;
  accent: Accent;
  challengesTitle: string;
  challenges: string[];
  solutionsTitle: string;
  solutions: { title: string; description: string }[];
  modulesTitle: string;
  modules: string[];
  caseTitle: string;
  caseNote: string;
};

export const industries: Industry[] = [
  {
    slug: "hotels-and-resorts",
    name: "Hotels and Resorts",
    navLabel: "Hotels & Resorts",
    short:
      "Direct booking portals, front-desk operations and guest experiences that raise revenue per room.",
    headline: "Hospitality technology that fills rooms and removes admin.",
    intro:
      "Hotels and resorts live on details: a booking made directly is worth more, a response time measured in minutes matters, and front-desk staff cannot afford slow systems. We build the technology stack that turns those realities into measurable results — from booking engines and property management integrations to guest apps and back-office reporting.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
    accent: "cyan",
    challengesTitle: "The pressures hotel teams tell us about",
    challenges: [
      "A high share of bookings arriving through expensive third-party channels.",
      "Room inventory spread across multiple systems that do not speak to each other.",
      "Slow responses to booking enquiries, especially outside office hours.",
      "Front-desk, housekeeping and maintenance coordination handled over radios and paper.",
      "Guest experience broken down between the website, the inbox and the PMS.",
    ],
    solutionsTitle: "What we build for hospitality",
    solutions: [
      {
        title: "Direct booking portal",
        description:
          "A fast, mobile-first booking engine with live availability, dynamic rates, deposits and add-on upsells that keeps guests on your own domain.",
      },
      {
        title: "Property management integration",
        description:
          "Two-way synchronisation with your PMS so rates, availability, reservations and guest profiles stay aligned without double entry.",
      },
      {
        title: "Front-desk and operations suite",
        description:
          "Check-in, room status, housekeeping scheduling, maintenance requests and shift handover in one operational view.",
      },
      {
        title: "Guest communication and upsell",
        description:
          "Pre-arrival messaging, in-stay service requests and post-stay follow-up that personalises offers by guest history.",
      },
      {
        title: "Revenue and performance reporting",
        description:
          "Occupancy, ADR, RevPAR and channel mix reporting per property and per market, available without waiting on head office.",
      },
      {
        title: "Restaurant and F&B ordering",
        description:
          "Table reservations, in-room dining and event enquiry handling integrated with the same guest profile.",
      },
    ],
    modulesTitle: "Modules commonly deployed",
    modules: [
      "Reservations & availability",
      "Channel manager sync",
      "Rates and promotions",
      "Deposits & refunds",
      "Room status & housekeeping",
      "Maintenance requests",
      "Guest profiles & preferences",
      "Revenue reporting",
      "Restaurant reservations",
      "F&B and event enquiry",
    ],
    caseTitle: "Resort Direct Booking Portal",
    caseNote:
      "An illustrative concept project showing how an independent resort can reduce reliance on third-party channels and manage stays end to end.",
  },
  {
    slug: "travel-agencies",
    name: "Travel Agencies",
    navLabel: "Travel Agencies",
    short:
      "Itinerary builders, supplier integrations and client portals that make complex trips easy to sell.",
    headline: "Travel technology for agencies that sell complexity with confidence.",
    intro:
      "Selling a multi-city trip is hard. Building it is harder. We give agencies tools that take the friction out of quoting — itinerary builders that assemble live options, supplier and pricing integrations, and client-facing portals that let travellers review, approve and pay without a single reply email.",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80",
    accent: "blue",
    challengesTitle: "The pressures agencies tell us about",
    challenges: [
      "Itineraries assembled by hand across emails and spreadsheets.",
      "Quotes that take days to price and go stale before approval.",
      "Supplier rates changing without a way to push updates to clients.",
      "Payments and documents collected through unsecured channels.",
      "No single view of which client is travelling, when, and on what.",
    ],
    solutionsTitle: "What we build for travel businesses",
    solutions: [
      {
        title: "Itinerary and quote builder",
        description:
          "Guided builders that assemble days, hotels, flights and activities into a client-ready proposal your team can brand and send.",
      },
      {
        title: "Supplier and rate integration",
        description:
          "Connected hotel, transport and activity suppliers so pricing, availability and status update without manual retyping.",
      },
      {
        title: "Client portal and payments",
        description:
          "A secure area where travellers confirm options, upload documents and pay deposits or balances online.",
      },
      {
        title: "Booking and operations desk",
        description:
          "A shared view of every confirmed, pending and in-progress booking with deadlines and document status.",
      },
      {
        title: "Commission and margin control",
        description:
          "Trackable pricing per supplier and product line so margin is visible before a booking is confirmed.",
      },
      {
        title: "Itinerary mobile experience",
        description:
          "A mobile itinerary for travellers with schedules, vouchers, maps and live updates during the trip.",
      },
    ],
    modulesTitle: "Modules commonly deployed",
    modules: [
      "Itinerary builder",
      "Quote & proposal builder",
      "Supplier rate feeds",
      "Availability & status sync",
      "Client document portal",
      "Online deposits & payments",
      "Booking operations desk",
      "Margin & commission tracking",
      "Traveller mobile itinerary",
      "Post-trip follow-up",
    ],
    caseTitle: "B2B CRM and Sales Automation",
    caseNote:
      "An illustrative concept project showing how a travel business can manage enquiries, quotes and clients in one connected pipeline.",
  },
  {
    slug: "retail-and-ecommerce",
    name: "Retail and E-commerce",
    navLabel: "Retail & E-commerce",
    short:
      "Storefronts, checkout and stock synchronisation that keep online and offline in step.",
    headline: "Commerce that works on the shop floor as well as the checkout.",
    intro:
      "Retailers live and die by the accuracy of stock and the speed of checkout. We build storefronts and the operational systems behind them — from multi-store inventory and pricing rules to order orchestration, returns and the warehouse dashboards that keep fulfilment honest.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    accent: "lime",
    challengesTitle: "The pressures retail teams tell us about",
    challenges: [
      "Stock levels that differ between the website, the warehouse and the shop floor.",
      "Checkout abandonment caused by friction, surprises or slow payment steps.",
      "Pricing and promotions maintained manually across channels.",
      "Peak periods overwhelming manual order processing and picking.",
      "Returns and refunds handled without a connected record of the customer.",
    ],
    solutionsTitle: "What we build for retail",
    solutions: [
      {
        title: "E-commerce storefront",
        description:
          "Fast, accessible storefronts with considered product pages, sensible search and merchandising that supports upsell and bundles.",
      },
      {
        title: "Checkout and payments",
        description:
          "Streamlined checkout with multiple payment methods, wallets, instalments and clear error handling, plus fraud signals and order limits.",
      },
      {
        title: "Inventory synchronisation",
        description:
          "Stock shared across store, warehouse and online channels so what is sold online is genuinely available.",
      },
      {
        title: "Warehouse and fulfilment",
        description:
          "Picking, packing, dispatch and returns workflows with barcode scanning and clear operational dashboards.",
      },
      {
        title: "Pricing and promotion engine",
        description:
          "Rules for regional pricing, tax, currency and campaign pricing, applied consistently wherever a customer shops.",
      },
      {
        title: "Loyalty and customer data",
        description:
          "Loyalty tiers, stored customer details and personalised offers connected to the same profile as in-store service.",
      },
    ],
    modulesTitle: "Modules commonly deployed",
    modules: [
      "Catalog & product content",
      "Search & merchandising",
      "Cart & checkout",
      "Payments, wallets & instalments",
      "Order management",
      "Inventory synchronisation",
      "Warehouse & fulfilment",
      "Returns & refunds",
      "Pricing & promotions",
      "Loyalty & CRM",
    ],
    caseTitle: "Retail ERP and Warehouse Dashboard",
    caseNote:
      "An illustrative concept project showing how a multi-store retailer can run stock, fulfilment and reporting from one system.",
  },
  {
    slug: "startups",
    name: "Startups",
    navLabel: "Startups",
    short:
      "Fast, lean product engineering that turns a first version into a fundable, scalable platform.",
    headline: "Ship the first version fast. Build for the next ten.",
    intro:
      "Startups need momentum, but they also need foundations that will not collapse when the company grows. We work in short, focused cycles: establish the product hypothesis, build the leanest useful version, and keep the architecture clean enough that the next stage is an evolution rather than a rewrite.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
    accent: "magenta",
    challengesTitle: "The pressures startups tell us about",
    challenges: [
      "Building features no one has asked for instead of validating the core assumption.",
      "Losing weeks to infrastructure decisions that do not matter yet.",
      "A prototype that cannot become a product because it was built to demo.",
      "No engineering process at all, which makes the first hire painful.",
      "Investor or customer technical due diligence arriving with little notice.",
    ],
    solutionsTitle: "What we build for startups",
    solutions: [
      {
        title: "Product discovery sprints",
        description:
          "Short structured engagements that reduce a business idea to a testable first release with success criteria agreed up front.",
      },
      {
        title: "MVP engineering",
        description:
          "The smallest version of the product that delivers the core value, built with production-quality code from day one.",
      },
      {
        title: "Rapid iteration",
        description:
          "Two-week cycles with a demo every cycle, so feedback lands while the code is still cheap to change.",
      },
      {
        title: "Cloud and scaling readiness",
        description:
          "Infrastructure that starts cheap and scales predictably, with the operational basics set up before you need them.",
      },
      {
        title: "Technical due diligence support",
        description:
          "Architecture documentation, environment diagrams and an honest account of technical risk for investor and partner review.",
      },
      {
        title: "Team extension",
        description:
          "Senior engineers embedded into your existing team, bringing process without imposing bureaucracy.",
      },
    ],
    modulesTitle: "Ways we can help",
    modules: [
      "Discovery & validation sprints",
      "MVP architecture and build",
      "Rapid feature iteration",
      "Design systems & UI kits",
      "API and integration layer",
      "DevOps and deployment pipelines",
      "Analytics and product instrumentation",
      "Technical due diligence prep",
      "Security and readiness review",
      "Team extension",
    ],
    caseTitle: "E-commerce Storefront and Checkout",
    caseNote:
      "An illustrative concept project showing how a young commerce brand can launch a fast storefront with a clean path to scale.",
  },
  {
    slug: "small-and-medium-businesses",
    name: "Small and Medium Businesses",
    navLabel: "Small & Medium Businesses",
    short:
      "Affordable, practical systems that give lean teams enterprise-grade control.",
    headline: "Enterprise-grade discipline, sized for a lean team.",
    intro:
      "Small and medium businesses often have complex operations and simple tools. We close that gap: practical systems that a team of five can run without a dedicated IT department, priced and scoped so the return is visible within a year.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80",
    accent: "teal",
    challengesTitle: "The pressures SME teams tell us about",
    challenges: [
      "Business-critical work still sitting in the founder's inbox.",
      "Software subscriptions that overlap, and features nobody uses.",
      "A growing team that needs processes written down before chaos sets in.",
      "Cash flow visibility that arrives too late to act on.",
      "Technology decisions made under time pressure without a roadmap.",
    ],
    solutionsTitle: "What we build for SMEs",
    solutions: [
      {
        title: "Business management system",
        description:
          "A single operational system for customers, orders, tasks and money, replacing the patchwork of spreadsheets and PDFs.",
      },
      {
        title: "Website and enquiry handling",
        description:
          "A credible website with structured enquiry forms that route automatically to the right person with full context.",
      },
      {
        title: "Process and workflow design",
        description:
          "We document how work really moves, then encode the routine parts so the team spends its time on exceptions and customers.",
      },
      {
        title: "Finance and cash-flow visibility",
        description:
          "Simple, reliable reporting on receivables, payables and pipeline so decisions are made on current information.",
      },
      {
        title: "Team and access management",
        description:
          "Onboarding checklists, role definitions and access reviews that keep a growing team secure and consistent.",
      },
      {
        title: "Phased technology roadmap",
        description:
          "A prioritised, costed plan across three horizons so technology investment follows business reality rather than a vendor's pitch.",
      },
    ],
    modulesTitle: "Commonly deployed",
    modules: [
      "CRM & enquiry management",
      "Quoting & invoicing",
      "Order and job tracking",
      "Expense & expense tracking",
      "Team rosters & attendance",
      "Document control",
      "Client portal",
      "Website & lead capture",
      "Reporting dashboards",
      "Technology roadmap",
    ],
    caseTitle: "B2B CRM and Sales Automation",
    caseNote:
      "An illustrative concept project showing how a growing B2B company can remove manual quoting and keep a clean pipeline.",
  },
  {
    slug: "corporate-enterprises",
    name: "Corporate Enterprises",
    navLabel: "Corporate Enterprises",
    short:
      "Enterprise platforms, integrations and governance built for scale, audit and multi-region operations.",
    headline: "Enterprise platforms that hold up under audit and scale.",
    intro:
      "At enterprise scale, technology decisions carry regulatory weight, procurement scrutiny and operational risk. We design integrated platforms, modernise legacy estates and enforce the governance, documentation and security controls that large organisations require — without slowing the business down.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    accent: "blue",
    challengesTitle: "The pressures enterprise teams tell us about",
    challenges: [
      "Core systems held together by undocumented integrations nobody dares change.",
      "Migration programmes that stall because legacy dependencies were never mapped.",
      "Regional offices running conflicting processes and duplicate master data.",
      "Audit findings that trace back to manual, undocumented process.",
      "Modern initiatives fighting a legacy estate with no migration path.",
    ],
    solutionsTitle: "What we build for enterprises",
    solutions: [
      {
        title: "Enterprise architecture",
        description:
          "Target architecture and a pragmatic migration roadmap, sequenced so each release delivers business value rather than risk.",
      },
      {
        title: "Legacy modernisation",
        description:
          "Strangler-pattern migration, API layers and data extraction that retire systems without a big-bang cutover.",
      },
      {
        title: "Integration platform",
        description:
          "Reliable service integration across ERP, CRM, finance and commerce systems, with monitoring and replayable failure handling.",
      },
      {
        title: "Governance and compliance",
        description:
          "Access control models, audit trails, data residency planning and documentation that satisfy internal audit and external regulators.",
      },
      {
        title: "Data and analytics platform",
        description:
          "Consolidated, governed data with self-service reporting so decisions stop depending on ad-hoc extracts.",
      },
      {
        title: "Enterprise enablement",
        description:
          "Change management, training programmes and phased rollouts by region and business unit.",
      },
    ],
    modulesTitle: "Commonly deployed",
    modules: [
      "Target architecture & roadmaps",
      "Legacy migration & decommissioning",
      "API and integration platform",
      "ERP & finance consolidation",
      "Data governance & warehousing",
      "Identity & access management",
      "Compliance, audit & policy controls",
      "Multi-region deployment",
      "Enterprise reporting",
      "Change & enablement",
    ],
    caseTitle: "Retail ERP and Warehouse Dashboard",
    caseNote:
      "An illustrative concept project showing how a multi-region retail group can consolidate reporting while keeping local operations intact.",
  },
  {
    slug: "professional-service-providers",
    name: "Professional Service Providers",
    navLabel: "Professional Service Providers",
    short:
      "Client portals, workflow automation and secure document handling for advisory practices.",
    headline: "Protect client trust while the practice grows.",
    intro:
      "Professional firms win on judgement and lose on administration. We build the systems that remove busywork: client onboarding that is secure and consistent, workflow automation for recurring compliance, and reporting that gives partners a real view of the practice.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
    accent: "cyan",
    challengesTitle: "The pressures practice teams tell us about",
    challenges: [
      "Onboarding that depends on a partner remembering every step.",
      "Client requests for documents arriving through untracked email.",
      "Time billed against a fixed-fee engagement tracked in spreadsheets.",
      "Deadline and compliance obligations held in people's heads.",
      "Fee proposals built from scratch for every new client.",
    ],
    solutionsTitle: "What we build for professional practices",
    solutions: [
      {
        title: "Client portal",
        description:
          "A secure, branded space for documents, messages and status, replacing attachments moving by email.",
      },
      {
        title: "Workflow automation",
        description:
          "Repeatable checklists and approval chains for engagement setup, review and sign-off, applied consistently.",
      },
      {
        title: "Time and fee tracking",
        description:
          "Timesheets tied to engagements and budget thresholds, so scope creep is visible before it becomes a dispute.",
      },
      {
        title: "Compliance and deadline calendar",
        description:
          "Obligations, renewals and review dates tracked centrally with automatic reminders and ownership.",
      },
      {
        title: "Proposal and engagement letters",
        description:
          "Reusable templates with fee options, scope statements and e-signature so proposals go out in hours, not days.",
      },
      {
        title: "Practice analytics",
        description:
          "Utilisation, realisation, fee mix and client concentration reporting at partner and practice level.",
      },
    ],
    modulesTitle: "Commonly deployed",
    modules: [
      "Client portal & secure messaging",
      "Document request & sign-off",
      "Engagement checklists",
      "Time & fee tracking",
      "Budget monitoring",
      "Proposal & engagement letters",
      "Compliance calendar",
      "Knowledge base",
      "Practice analytics",
      "Billing & collections",
    ],
    caseTitle: "B2B CRM and Sales Automation",
    caseNote:
      "An illustrative concept project showing how a professional firm can streamline onboarding and keep a clean client pipeline.",
  },
];

export const getIndustry = (slug: string) =>
  industries.find((i) => i.slug === slug);
