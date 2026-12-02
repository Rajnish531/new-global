import type { Accent } from "./services";

export type ProjectKind = "client" | "internal" | "concept";

export type ProjectScreen = {
  title: string;
  caption: string;
  kind: "dashboard" | "table" | "calendar" | "checkout" | "mobile";
  stats?: { label: string; value: string; tone?: "up" | "down" | "neutral" }[];
  rows?: { primary: string; secondary: string; status: string; tone: "green" | "amber" | "blue" | "grey" }[];
};

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  kindLabel: string;
  kindNote: string;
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
  outcome?: string;
  outcomeNote?: string;
  screens: ProjectScreen[];
  stack: string[];
};

export const projectKindMeta: Record<
  ProjectKind,
  { label: string; description: string; badge: string }
> = {
  client: {
    label: "Client project",
    description:
      "Delivered for a named client under a signed agreement. Details are published with the client's written permission.",
    badge: "Client project",
  },
  internal: {
    label: "Internal product",
    description:
      "Built and used by Global Infosoft to run our own business. These are our products, not client work.",
    badge: "Internal product",
  },
  concept: {
    label: "Concept demonstration",
    description:
      "An illustrative showcase built with sample data to demonstrate our approach, design standards and technical capability. It is not client work and no customer or result is represented.",
    badge: "Concept",
  },
};

export const projects: Project[] = [
  {
    slug: "resort-direct-booking-portal",
    name: "Resort Direct Booking Portal",
    kind: "concept",
    kindLabel: "Concept demonstration",
    kindNote:
      "Illustrative concept project. All interface screens, metrics, rates and bookings shown are sample data created for demonstration purposes. No real customer, booking or performance result is represented.",
    sector: "Hotels & Resorts",
    accent: "cyan",
    summary:
      "A direct booking experience that keeps guests on the resort's own site and gives the front office one live view of every stay.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Resort infinity pool and guest terrace at dusk",
    scope: [
      "Guest journey and interface design",
      "Booking engine and availability",
      "Property system integration",
      "Front office operations view",
    ],
    challenge:
      "Room enquiries were handled by email during office hours only, and a large share of reservations arrived through third-party channels at a meaningful commission cost. The property needed a booking path that worked as well on a phone as it did on a desktop, and a team that could see availability without calling head office.",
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
          "Occupancy, booking source and revenue reporting was set up with the property team, alongside documentation and role-based training for launch.",
      },
    ],
    modules: [
      "Availability and rates",
      "Reservations and deposits",
      "Add-on upsells",
      "Property system synchronisation",
      "Front desk and check-in",
      "Housekeeping scheduling",
      "Maintenance requests",
      "Guest profiles",
      "Revenue reporting",
      "Admin and roles",
    ],
    outcome:
      "A complete, connected booking and operations concept, with the dashboard and confirmation screens shown here using illustrative sample data.",
    outcomeNote:
      "No performance figures are claimed for this concept. The metrics on screen are sample data.",
    screens: [
      {
        title: "Front desk dashboard",
        caption:
          "Arrivals, departures and room status for the day, in one view.",
        kind: "dashboard",
        stats: [
          { label: "Arrivals", value: "18" },
          { label: "Occupancy", value: "84%", tone: "up" },
          { label: "Departures", value: "11" },
          { label: "Open tasks", value: "24", tone: "down" },
        ],
        rows: [
          {
            primary: "Room 204 — Deluxe Garden",
            secondary: "Arriving 14:20 · 2 nights",
            status: "Ready",
            tone: "green",
          },
          {
            primary: "Room 118 — Pool Villa",
            secondary: "Arriving 15:40 · 5 nights",
            status: "In progress",
            tone: "amber",
          },
          {
            primary: "Room 305 — Hill View Suite",
            secondary: "Departing 11:00",
            status: "Checkout",
            tone: "blue",
          },
          {
            primary: "Room 212 — Deluxe Garden",
            secondary: "Arriving 16:10 · 1 night",
            status: "Pending",
            tone: "grey",
          },
        ],
      },
      {
        title: "Booking confirmation",
        caption:
          "What the guest receives after booking directly.",
        kind: "checkout",
        stats: [
          { label: "Reservation", value: "RSV-40921" },
          { label: "Nights", value: "2" },
          { label: "Total", value: "$480" },
          { label: "Deposit paid", value: "$144", tone: "up" },
        ],
        rows: [
          {
            primary: "Deluxe Garden View",
            secondary: "Room 204 · 12 – 14 Oct",
            status: "Confirmed",
            tone: "green",
          },
          {
            primary: "Breakfast for two",
            secondary: "Included in rate",
            status: "Added",
            tone: "blue",
          },
          {
            primary: "Late checkout, 2pm",
            secondary: "Subject to availability",
            status: "Requested",
            tone: "amber",
          },
        ],
      },
      {
        title: "Housekeeping schedule",
        caption:
          "Room turnover sequenced so the team works in order, not at random.",
        kind: "calendar",
        rows: [
          {
            primary: "Floor 2 · 12 rooms",
            secondary: "Turnover 09:00 – 11:30",
            status: "In progress",
            tone: "amber",
          },
          {
            primary: "Floor 3 · 9 rooms",
            secondary: "Turnover 11:30 – 13:00",
            status: "Queued",
            tone: "blue",
          },
          {
            primary: "Villa block · 4 villas",
            secondary: "Turnover 13:00 – 15:00",
            status: "Queued",
            tone: "grey",
          },
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Redis", "REST APIs"],
  },
  {
    slug: "retail-erp-warehouse-dashboard",
    name: "Retail ERP and Warehouse Dashboard",
    kind: "concept",
    kindLabel: "Concept demonstration",
    kindNote:
      "Illustrative concept project. Interfaces, stock levels, supplier names, charts and figures displayed are sample data created for demonstration. No real customer, inventory or performance outcome is represented.",
    sector: "Retail & E-commerce",
    accent: "lime",
    summary:
      "A single operational system for purchasing, stock, fulfilment and margin across stores, warehouse and online channels.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Retail warehouse shelving with organised stock",
    scope: [
      "Process mapping",
      "ERP architecture",
      "Warehouse workflows",
      "Management reporting",
    ],
    challenge:
      "Stock truth was split across a store system, a warehouse spreadsheet and an online channel that only updated nightly. Buyers made reordering decisions from last week's numbers, and month-end margin reporting took a week to assemble by hand.",
    solution:
      "We mapped procurement, receiving, storage, picking and replenishment end to end, then built a modular ERP where stock moves in real time between store, warehouse and online. Dashboards give buying, operations and leadership the same figures, with exception reporting for the things that need attention.",
    approach: [
      {
        title: "Process discovery",
        description:
          "Store, warehouse and finance teams were interviewed and observed so the design reflected real exceptions rather than an idealised workflow.",
      },
      {
        title: "Modular ERP build",
        description:
          "Purchasing, goods receipt, stock ledger, transfers, picking, dispatch and adjustments were implemented as connected modules over a shared data model.",
      },
      {
        title: "Warehouse interface",
        description:
          "A barcode-driven picking and dispatch workflow designed for speed on a warehouse floor, with support for scanning stations.",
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
      "Picking and packing",
      "Dispatch and documents",
      "Replenishment rules",
      "Cycle counting",
      "Margin analytics",
      "Financial exports",
    ],
    outcome:
      "An end-to-end retail operations concept where every screen uses illustrative sample data rather than live business records.",
    outcomeNote:
      "No margin, revenue or stock accuracy figures are claimed for this concept.",
    screens: [
      {
        title: "Stock position",
        caption:
          "Live stock across every location, with the exceptions surfaced first.",
        kind: "dashboard",
        stats: [
          { label: "Stock value", value: "$1.28M", tone: "up" },
          { label: "Lines tracked", value: "3,412" },
          { label: "Below reorder", value: "47", tone: "down" },
          { label: "Open transfers", value: "9" },
        ],
        rows: [
          {
            primary: "Cotton Crew T-Shirt · White",
            secondary: "Store 4 · Warehouse A · Online",
            status: "Low",
            tone: "amber",
          },
          {
            primary: "Ceramic Mug Set · 4 piece",
            secondary: "Store 1 · Warehouse A",
            status: "In stock",
            tone: "green",
          },
          {
            primary: "Linen Throw · Charcoal",
            secondary: "Store 2 · Online",
            status: "Reserved",
            tone: "blue",
          },
          {
            primary: "Steel Water Bottle 750ml",
            secondary: "Warehouse B",
            status: "On order",
            tone: "grey",
          },
        ],
      },
      {
        title: "Replenishment queue",
        caption:
          "Purchase suggestions built from sell-through, not gut feel.",
        kind: "table",
        rows: [
          {
            primary: "Cotton Crew T-Shirt · White",
            secondary: "Suggested order 240 units · $3,360",
            status: "Approve",
            tone: "amber",
          },
          {
            primary: "Ceramic Mug Set · 4 piece",
            secondary: "Suggested order 90 units · $2,250",
            status: "Approve",
            tone: "amber",
          },
          {
            primary: "Linen Throw · Charcoal",
            secondary: "Suggested order 40 units · $2,800",
            status: "Review",
            tone: "blue",
          },
          {
            primary: "Steel Water Bottle 750ml",
            secondary: "Suggested order 180 units · $2,340",
            status: "Review",
            tone: "grey",
          },
        ],
      },
      {
        title: "Picking run",
        caption:
          "A sequenced pick list for the warehouse floor.",
        kind: "table",
        rows: [
          {
            primary: "Aisle 4 · Shelf 2 · 40 units",
            secondary: "Batch 2211 · Order set #8841",
            status: "Picked",
            tone: "green",
          },
          {
            primary: "Aisle 4 · Shelf 6 · 24 units",
            secondary: "Batch 2212 · Order set #8841",
            status: "Picking",
            tone: "amber",
          },
          {
            primary: "Aisle 7 · Bay 1 · 18 units",
            secondary: "Batch 2213 · Order set #8844",
            status: "Queued",
            tone: "blue",
          },
          {
            primary: "Aisle 7 · Bay 3 · 12 units",
            secondary: "Batch 2214 · Order set #8844",
            status: "Queued",
            tone: "grey",
          },
        ],
      },
    ],
    stack: ["React", "TypeScript", "PostgreSQL", "NestJS", "Docker", "Chart.js"],
  },
  {
    slug: "b2b-crm-sales-automation",
    name: "B2B CRM and Sales Automation",
    kind: "concept",
    kindLabel: "Concept demonstration",
    kindNote:
      "Illustrative concept project. Pipeline figures, company names, activity records and reports shown are sample data created for demonstration purposes. No real customer, revenue or performance result is represented.",
    sector: "B2B & Distribution",
    accent: "magenta",
    summary:
      "A sales platform that captures every enquiry instantly, guides it through a real pipeline, and quotes in minutes instead of days.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Business team reviewing a pipeline on a shared screen",
    scope: [
      "Sales process design",
      "CRM build",
      "Quote automation",
      "Revenue reporting",
    ],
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
      "Lead capture and routing",
      "Pipeline and stages",
      "Contact and company records",
      "Activity timeline",
      "Quote and proposal builder",
      "Price lists and approvals",
      "Task automation",
      "Email integration",
      "Sales forecasting",
      "Team performance analytics",
    ],
    outcome:
      "A connected sales workspace concept, with pipeline values and win rates shown as illustrative sample data.",
    outcomeNote:
      "No conversion rate or revenue outcome is claimed for this concept.",
    screens: [
      {
        title: "Pipeline",
        caption:
          "Live pipeline value, weighted by the probability each stage actually carries.",
        kind: "dashboard",
        stats: [
          { label: "Open pipeline", value: "$486K" },
          { label: "Weighted", value: "$212K", tone: "up" },
          { label: "New this week", value: "23" },
          { label: "Avg. age", value: "11 days", tone: "down" },
        ],
        rows: [
          {
            primary: "Northwind Trading Co.",
            secondary: "Annual supply agreement · $48,000",
            status: "Proposal sent",
            tone: "blue",
          },
          {
            primary: "Calder Marine Ltd",
            secondary: "Pilot for two vessels · $22,500",
            status: "Negotiating",
            tone: "amber",
          },
          {
            primary: "Harrow & Sons",
            secondary: "Three-year framework · $96,000",
            status: "Qualified",
            tone: "green",
          },
          {
            primary: "Peregrine Logistics",
            secondary: "Replacement units · $31,200",
            status: "New enquiry",
            tone: "grey",
          },
        ],
      },
      {
        title: "Quote builder",
        caption:
          "Pricing pulled from approved lists, with the approval threshold visible.",
        kind: "table",
        rows: [
          {
            primary: "Supply agreement · 3 year",
            secondary: "3 line items · $96,000 · margin 31%",
            status: "Needs approval",
            tone: "amber",
          },
          {
            primary: "Replacement units · 120 off",
            secondary: "1 line item · $31,200 · margin 24%",
            status: "Within limit",
            tone: "green",
          },
          {
            primary: "Pilot installation",
            secondary: "2 line items · $22,500 · margin 19%",
            status: "Within limit",
            tone: "green",
          },
        ],
      },
      {
        title: "Enquiry inbox",
        caption:
          "Every enquiry in one queue, with the source kept intact.",
        kind: "calendar",
        rows: [
          {
            primary: "Website form · ERP enquiry",
            secondary: "Received 09:14 · assigned to A. Rao",
            status: "New",
            tone: "grey",
          },
          {
            primary: "Call logged · Peregrine Logistics",
            secondary: "Received 10:02 · assigned to S. Khan",
            status: "Contacted",
            tone: "blue",
          },
          {
            primary: "Trade show · Calder Marine",
            secondary: "Received yesterday · assigned to M. Iyer",
            status: "Qualified",
            tone: "green",
          },
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Resend", "cron jobs"],
  },
  {
    slug: "ecommerce-storefront-and-checkout",
    name: "E-commerce Storefront and Checkout",
    kind: "concept",
    kindLabel: "Concept demonstration",
    kindNote:
      "Illustrative concept project. Product names, prices, order records and analytics shown are sample data created for demonstration purposes. No real customer, transaction or performance result is represented.",
    sector: "Retail & E-commerce",
    accent: "blue",
    summary:
      "A fast storefront with a deliberate checkout, product content that sells, and stock that stays accurate across channels.",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern retail store interior with product displays",
    scope: [
      "Storefront design",
      "Checkout engineering",
      "Catalogue and search",
      "Performance work",
    ],
    challenge:
      "The storefront was slow on mobile and the checkout asked for information twice. Customers reached the payment step and left, and the catalogue offered no clear path between a browsing question and a confident purchase.",
    solution:
      "We rebuilt the storefront around product clarity and speed: better content models, faster search, honest delivery information earlier in the journey, and a checkout reduced to the minimum viable steps with saved details for returning customers.",
    approach: [
      {
        title: "Storefront design system",
        description:
          "A component system covering product, collection, editorial and campaign surfaces, keeping new pages consistent and quick to build.",
      },
      {
        title: "Search and merchandising",
        description:
          "Search relevance, filtering and sort behaviour tuned alongside editorial collections so discovery worked for both intent-led and browsing shoppers.",
      },
      {
        title: "Checkout engineering",
        description:
          "The payment flow rebuilt for clarity and speed, with address autocomplete, multiple payment methods and resilient error recovery.",
      },
      {
        title: "Performance and resilience",
        description:
          "Image delivery, caching and edge rendering tuned so the storefront performs on mid-range mobile devices and holds up during demand peaks.",
      },
    ],
    modules: [
      "Product and collection pages",
      "Search and filtering",
      "Cart and saved items",
      "Multi-step checkout",
      "Payments and wallets",
      "Order confirmation and tracking",
      "Editorial content pages",
      "Promotions and bundles",
      "Customer accounts",
      "Performance tuning",
    ],
    outcome:
      "A complete commerce concept from product discovery through to confirmation, with all products, orders and metrics shown as illustrative sample data.",
    outcomeNote:
      "No conversion rate, revenue or page-speed improvement is claimed for this concept.",
    screens: [
      {
        title: "Storefront dashboard",
        caption:
          "Trading view for the merchandising team.",
        kind: "dashboard",
        stats: [
          { label: "Revenue today", value: "$8,420", tone: "up" },
          { label: "Orders", value: "142" },
          { label: "Conversion", value: "2.9%", tone: "up" },
          { label: "Refunds", value: "3", tone: "down" },
        ],
        rows: [
          {
            primary: "Linen Throw · Charcoal",
            secondary: "214 units · $4,280",
            status: "Selling well",
            tone: "green",
          },
          {
            primary: "Cotton Crew T-Shirt · White",
            secondary: "96 units · $1,344",
            status: "Restock soon",
            tone: "amber",
          },
          {
            primary: "Steel Water Bottle 750ml",
            secondary: "61 units · $793",
            status: "Steady",
            tone: "blue",
          },
          {
            primary: "Ceramic Mug Set · 4 piece",
            secondary: "18 units · $450",
            status: "Low stock",
            tone: "grey",
          },
        ],
      },
      {
        title: "Checkout",
        caption:
          "Three steps, no repeated questions, delivery date shown up front.",
        kind: "checkout",
        stats: [
          { label: "Items", value: "3" },
          { label: "Delivery", value: "Oct 14" },
          { label: "Subtotal", value: "$86.00" },
          { label: "Total", value: "$93.18", tone: "neutral" },
        ],
        rows: [
          {
            primary: "Delivery — Standard",
            secondary: "Arrives Oct 14 · $6.00",
            status: "Selected",
            tone: "green",
          },
          {
            primary: "Payment — Card ending 4412",
            secondary: "Visa · saved for next time",
            status: "Selected",
            tone: "blue",
          },
          {
            primary: "Billing address",
            secondary: "Matches delivery address",
            status: "Confirmed",
            tone: "grey",
          },
        ],
      },
      {
        title: "Stock across channels",
        caption:
          "One stock picture for the website, the marketplace and the store.",
        kind: "table",
        rows: [
          {
            primary: "Linen Throw · Charcoal",
            secondary: "Web 42 · Market 18 · Store 11",
            status: "In stock",
            tone: "green",
          },
          {
            primary: "Cotton Crew T-Shirt · White",
            secondary: "Web 0 · Market 24 · Store 6",
            status: "Reserved",
            tone: "amber",
          },
          {
            primary: "Steel Water Bottle 750ml",
            secondary: "Web 96 · Market 40 · Store 30",
            status: "In stock",
            tone: "green",
          },
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL", "Edge caching"],
  },
  {
    slug: "enquiry-and-delivery-console",
    name: "Enquiry and Delivery Console",
    kind: "internal",
    kindLabel: "Internal product",
    kindNote:
      "This is our own system, built and used by Global Infosoft to receive, qualify and deliver incoming project enquiries. It is internal tooling, not a client project, and no client is represented.",
    sector: "Global Infosoft — internal operations",
    accent: "teal",
    summary:
      "The internal console our own team uses to receive enquiries, qualify them against capacity, and keep delivery moving.",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A team working together around a table in a bright office",
    scope: [
      "Enquiry intake and storage",
      "Qualification workflow",
      "Capacity and scheduling view",
      "Client communication history",
    ],
    challenge:
      "Enquiries arrived by email, by phone and through the website, and each one needed to be read, qualified and matched to someone who had capacity to start. Doing that with inboxes and spreadsheets meant the pipeline was never quite accurate, and nothing was ever lost — it just quietly went stale.",
    solution:
      "We built a console that receives every enquiry into a single record, captures the detail that helps us qualify it, matches it against current team capacity, and keeps the full conversation history in one place. Every enquiry on this site is stored here before a person reads it.",
    approach: [
      {
        title: "Designed around our own process",
        description:
          "The console follows how we actually work — read, qualify, assign, respond — rather than a generic sales pipeline structure.",
      },
      {
        title: "Storage and delivery combined",
        description:
          "Enquiries are written to a secure database and delivered to the team inbox by the same request, so a submission is never acknowledged without being saved.",
      },
      {
        title: "Capacity-aware assignment",
        description:
          "Each enquiry is matched against what the team can actually take on, so we stop accepting work we cannot deliver well.",
      },
      {
        title: "Full history",
        description:
          "Every contact, note and attachment sits on the enquiry record, so anyone picking it up can see the whole conversation.",
      },
    ],
    modules: [
      "Enquiry intake and validation",
      "Spam and timing controls",
      "Attachment handling",
      "Qualification and status workflow",
      "Assignment against capacity",
      "Team notification",
      "Full interaction history",
      "Reporting",
    ],
    outcome:
      "An internal system in daily use by our team. Enquiries submitted through this website are stored in it before anyone sees them, and delivered to the team inbox by the same request.",
    outcomeNote:
      "Screens shown here contain our own sample records, not client data.",
    screens: [
      {
        title: "Enquiry queue",
        caption:
          "Every enquiry received through the website, newest first.",
        kind: "dashboard",
        stats: [
          { label: "New", value: "6" },
          { label: "Qualifying", value: "4" },
          { label: "Scheduled", value: "9" },
          { label: "This month", value: "23" },
        ],
        rows: [
          {
            primary: "ERP replacement enquiry · UK",
            secondary: "Received today · not yet assigned",
            status: "New",
            tone: "grey",
          },
          {
            primary: "Storefront rebuild · UAE",
            secondary: "Received today · assignment pending",
            status: "New",
            tone: "grey",
          },
          {
            primary: "Field service app · USA",
            secondary: "Received yesterday · discovery booked",
            status: "Scheduled",
            tone: "blue",
          },
          {
            primary: "CRM integration · India",
            secondary: "Received 3 days ago · proposal sent",
            status: "Proposal out",
            tone: "green",
          },
        ],
      },
      {
        title: "Qualification",
        caption:
          "The detail we capture to decide whether we are the right fit.",
        kind: "table",
        rows: [
          {
            primary: "Scope fits our services",
            secondary: "ERP for a multi-branch distributor",
            status: "Yes",
            tone: "green",
          },
          {
            primary: "Budget within range",
            secondary: "$50,000 – $150,000",
            status: "Yes",
            tone: "green",
          },
          {
            primary: "Delivery capacity",
            secondary: "Available from next month",
            status: "Check",
            tone: "amber",
          },
          {
            primary: "NDA required before discovery",
            secondary: "Requested by the client",
            status: "Action",
            tone: "blue",
          },
        ],
      },
      {
        title: "Weekly capacity",
        caption:
          "What the team can take on, so we do not over-commit.",
        kind: "calendar",
        rows: [
          {
            primary: "Web and front-end squad",
            secondary: "2 of 3 engineers available",
            status: "Available",
            tone: "green",
          },
          {
            primary: "Business systems squad",
            secondary: "Fully allocated this month",
            status: "Waitlist",
            tone: "amber",
          },
          {
            primary: "Cloud and operations",
            secondary: "1 engineer available from week 3",
            status: "Partial",
            tone: "blue",
          },
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Resend", "Node.js"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
