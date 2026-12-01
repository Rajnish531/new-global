import type { Accent } from "./services";

export type Project = {
  slug: string;
  name: string;
  clientType: string;
  sector: string;
  accent: Accent;
  summary: string;
  image: string;
  imageAlt: string;
  scope: string[];
  challenge: string;
  solution: string;
  approach: { title: string; description: string }[];
  modules: string[];
  outcome: string;
  disclaimer: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "resort-direct-booking-portal",
    name: "Resort Direct Booking Portal",
    clientType: "Independent resort group",
    sector: "Hotels & Resorts",
    accent: "cyan",
    summary:
      "A direct booking experience that keeps guests on the resort's own site and gives the front office one live view of every stay.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Resort infinity pool and guest terrace at dusk",
    scope: ["UX and interface design", "Booking engine", "PMS integration", "Operations dashboard"],
    challenge:
      "Room enquiries were handled by email during office hours only, and a large share of reservations arrived through third-party channels at a significant commission cost. The resort needed a booking path that worked as well on a phone as it did on a desktop, and a property team that could see availability without calling head office.",
    solution:
      "We designed a mobile-first booking journey — availability, room types, add-ons, deposits and confirmation — supported by a booking engine that talks to the existing property system. Behind it sits an operations view for front desk, housekeeping and maintenance, so a reservation, a room status and a service request all live in the same place.",
    approach: [
      {
        title: "Journey and interface design",
        description:
          "Guest journeys and staff workflows were mapped and tested on real devices before development began, with the booking path reduced to the fewest viable steps.",
      },
      {
        title: "Booking engine and availability",
        description:
          "Rate and inventory rules were modelled and synchronised with the property management system, including deposits, cancellation windows and package add-ons.",
      },
      {
        title: "Property operations module",
        description:
          "Check-in, room status, housekeeping sequencing and maintenance tickets were given a single operational workflow with clear ownership at each step.",
      },
      {
        title: "Reporting and handover",
        description:
          "Occupancy, booking source and revenue reporting was set up with the property team, along with documentation and role-based training for launch.",
      },
    ],
    modules: [
      "Availability & rates",
      "Reservations & deposits",
      "Add-on upsells",
      "PMS synchronisation",
      "Front desk & check-in",
      "Housekeeping scheduling",
      "Maintenance requests",
      "Guest profiles",
      "Revenue reporting",
      "Admin & roles",
    ],
    outcome:
      "A complete, connected booking and operations concept — with the analytics dashboard and confirmations shown here using illustrative sample data.",
    disclaimer:
      "Illustrative concept project. All interface screens, metrics, rates and bookings shown in this showcase are sample data created for demonstration purposes. No real customer, booking or performance result is represented.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Redis", "REST APIs"],
  },
  {
    slug: "retail-erp-warehouse-dashboard",
    name: "Retail ERP and Warehouse Dashboard",
    clientType: "Multi-store retail group",
    sector: "Retail & E-commerce",
    accent: "lime",
    summary:
      "A single operational system for purchasing, stock, fulfilment and margin across stores, warehouse and online channels.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Retail warehouse shelving with organised stock",
    scope: ["Process mapping", "ERP architecture", "Warehouse workflows", "Management reporting"],
    challenge:
      "Stock truth was split across a store system, a warehouse spreadsheet and an online channel that only updated nightly. Buyers made reordering decisions from last week's numbers, and month-end margin reporting took a week to assemble by hand.",
    solution:
      "We mapped procurement, receiving, storage, picking and replenishment end to end, then built a modular ERP where stock moves in real time between store, warehouse and online. Dashboards give buying, operations and leadership the same figures, with exception reporting for the things that need attention.",
    approach: [
      {
        title: "Process discovery",
        description:
          "Store, warehouse and finance teams were interviewed and observed so the design reflected real exceptions, not an idealised workflow.",
      },
      {
        title: "Modular ERP build",
        description:
          "Purchasing, goods receipt, stock ledger, transfers, picking, dispatch and adjustments were implemented as connected modules over a shared data model.",
      },
      {
        title: "Warehouse interface",
        description:
          "A barcode-driven picking and dispatch workflow was designed for speed on a warehouse floor, with device support for scanning stations.",
      },
      {
        title: "Reporting layer",
        description:
          "Role-specific dashboards for buyers, store managers and the executive team, with scheduled exports replacing the manual month-end pack.",
      },
    ],
    modules: [
      "Purchase orders",
      "Goods receipt",
      "Stock ledger",
      "Multi-location transfers",
      "Picking & packing",
      "Dispatch & documents",
      "Replenishment rules",
      "Cycle counting",
      "Margin analytics",
      "Financial exports",
    ],
    outcome:
      "An end-to-end retail operations concept where every screenshot uses illustrative sample data rather than live business records.",
    disclaimer:
      "Illustrative concept project. Interfaces, stock levels, supplier names, charts and figures displayed here are sample data created for demonstration. No real customer, inventory or performance outcome is represented.",
    stack: ["React", "TypeScript", "PostgreSQL", "NestJS", "Docker", "Chart.js"],
  },
  {
    slug: "b2b-crm-sales-automation",
    name: "B2B CRM and Sales Automation",
    clientType: "Business-to-business supplier",
    sector: "B2B & Distribution",
    accent: "magenta",
    summary:
      "A sales platform that captures every enquiry instantly, guides it through a real pipeline, and quotes in minutes instead of days.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Business team reviewing a pipeline on a screen",
    scope: ["Sales process design", "CRM build", "Quote automation", "Reporting"],
    challenge:
      "Enquiries from the website, the phone and trade shows all arrived differently, and the pipeline lived in individual spreadsheets. Quoting took two days, which meant slower responses than competitors, and there was no reliable view of what was actually likely to close.",
    solution:
      "We built a CRM where every enquiry lands in one place with its source attached, moves through stages that reflect how the team really sells, and triggers automated follow-up. Quoting draws from approved price lists so a proposal can be issued in minutes, with margin visible before the deal is confirmed.",
    approach: [
      {
        title: "Pipeline design",
        description:
          "Stages, exit criteria and probability were defined with the sales team, then encoded into the platform with matching automation.",
      },
      {
        title: "Omnichannel capture",
        description:
          "Web forms, enquiry emails and logged calls were connected to a shared record so nothing depends on someone triaging an inbox.",
      },
      {
        title: "Quote and order flow",
        description:
          "Price lists, quantity rules and approval thresholds were built into a quoting flow that produces branded, trackable proposals.",
      },
      {
        title: "Forecast and reporting",
        description:
          "Pipeline value, conversion by source and rep performance were surfaced in dashboards leadership trusted, replacing weekly email updates.",
      },
    ],
    modules: [
      "Lead capture & routing",
      "Pipeline & stages",
      "Contact & company records",
      "Activity timeline",
      "Quote & proposal builder",
      "Price lists & approvals",
      "Task automation",
      "Email integration",
      "Sales forecasting",
      "Team performance analytics",
    ],
    outcome:
      "A connected sales workspace concept — pipeline values, win rates and reporting shown here are illustrative sample data.",
    disclaimer:
      "Illustrative concept project. Pipeline figures, company names, activity records and reports shown are sample data created for demonstration purposes. No real customer, revenue or performance result is represented.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "SendGrid", "cron jobs"],
  },
  {
    slug: "ecommerce-storefront-and-checkout",
    name: "E-commerce Storefront and Checkout",
    clientType: "Direct-to-consumer brand",
    sector: "Retail & E-commerce",
    accent: "blue",
    summary:
      "A fast storefront with a deliberate checkout, product content that sells, and stock that stays accurate across channels.",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern retail store interior with product displays",
    scope: ["Storefront design", "Checkout engineering", "Catalogue & search", "Performance"],
    challenge:
      "The brand's storefront was slow on mobile and the checkout asked for information twice. Customers reached the payment step and left, and the catalogue offered no clear path between a browsing question and a confident purchase.",
    solution:
      "We rebuilt the storefront around product clarity and speed: better content models, faster search, honest delivery information earlier in the journey, and a checkout reduced to the minimum viable steps with saved details for returning customers.",
    approach: [
      {
        title: "Storefront design system",
        description:
          "A component system was created for product, collection, editorial and campaign surfaces, keeping new pages consistent and quick to build.",
      },
      {
        title: "Search and merchandising",
        description:
          "Search relevance, filtering and sort behaviour were tuned alongside editorial collections so discovery worked for both intent-led and browsing shoppers.",
      },
      {
        title: "Checkout engineering",
        description:
          "The payment flow was rebuilt for clarity and speed, with address autocomplete, multiple payment methods and resilient error recovery.",
      },
      {
        title: "Performance and resilience",
        description:
          "Image delivery, caching and edge rendering were tuned so the storefront performs on mid-range mobile devices and during demand peaks.",
      },
    ],
    modules: [
      "Product & collection pages",
      "Search & filtering",
      "Cart & saved items",
      "Multi-step checkout",
      "Payments & wallets",
      "Order confirmation & tracking",
      "Editorial content pages",
      "Promotions & bundles",
      "Customer accounts",
      "Performance tuning",
    ],
    outcome:
      "A complete commerce concept from product discovery through to confirmation, with all products, orders and metrics shown as illustrative sample data.",
    disclaimer:
      "Illustrative concept project. Product names, prices, order records and analytics shown are sample data created for demonstration purposes. No real customer, transaction or performance result is represented.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL", "Edge caching"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
