import type { Accent } from "./services";

export type Industry = {
  slug: string;
  name: string;
  navLabel: string;
  short: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  accent: Accent;
  challengesTitle: string;
  challenges: { title: string; description: string }[];
  solutionsTitle: string;
  solutions: { title: string; description: string }[];
  approachTitle: string;
  approach: { title: string; description: string }[];
  technologiesTitle: string;
  technologies: string[];
  modulesTitle: string;
  modules: string[];
  relatedServices: string[];
  faqs: { question: string; answer: string }[];
  caseSlug: string;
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
      "A hotel's technology decisions show up in two places: how much of the booking you keep, and how much time your staff lose to systems that fight them. We build the layer between the two — direct booking engines that work on a phone at 11pm, property management integrations that stop double entry, and front-desk tools that a night receptionist can operate without a manual.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Hotel exterior and swimming pool at golden hour",
    accent: "cyan",
    challengesTitle: "What hotel teams tell us about",
    challenges: [
      {
        title: "Too much of the booking goes to third parties",
        description:
          "A meaningful share of reservations arrives through an OTA, and the commission on that revenue is permanent. Direct bookings are worth significantly more for the same room night.",
      },
      {
        title: "Enquiries outside office hours go cold",
        description:
          "A guest emailing at 9pm expects an answer overnight. If nobody replies until 9am, they have already booked somewhere else.",
      },
      {
        title: "Inventory lives in several systems",
        description:
          "The property system, the channel manager and the booking engine each hold part of the picture, and the reconciliation between them is manual.",
      },
      {
        title: "The front desk runs on radios and paper",
        description:
          "Room status, housekeeping sequencing and maintenance requests are tracked on whiteboards and in staff memory, which is exactly where mistakes live.",
      },
      {
        title: "Guest experience breaks between channels",
        description:
          "A guest books online, calls the desk about a different room, and arrives to find their preference was never carried across.",
      },
    ],
    solutionsTitle: "What we build for hospitality",
    solutions: [
      {
        title: "Direct booking portal",
        description:
          "A fast, mobile-first booking engine with live availability, rates, deposits and add-on upsells, so a guest can complete a reservation without opening an email client.",
      },
      {
        title: "Property management integration",
        description:
          "Two-way synchronisation with your PMS so rates, availability, reservations and guest profiles stay aligned without anyone typing the same thing twice.",
      },
      {
        title: "Front-desk and operations suite",
        description:
          "Check-in, room status, housekeeping sequencing, maintenance requests and shift handover in a single operational view that the night team can actually use.",
      },
      {
        title: "Guest communication",
        description:
          "Pre-arrival messaging, in-stay service requests and post-stay follow-up driven by the guest's own history rather than a broadcast list.",
      },
      {
        title: "Revenue reporting",
        description:
          "Occupancy, average rate and channel mix reporting per property and per market, available to the property without waiting on head office.",
      },
      {
        title: "Food and beverage",
        description:
          "Table reservations, in-room dining and event enquiries handled against the same guest profile, so a preference given once is used everywhere.",
      },
    ],
    approachTitle: "How we approach hospitality builds",
    approach: [
      {
        title: "We test the booking path on a phone, at night",
        description:
          "Most reservations are made on a mobile connection at an inconvenient hour. If the flow does not work there, nothing else about the design matters.",
      },
      {
        title: "We look at what the night shift actually touches",
        description:
          "Front desk and housekeeping workflows are observed during a shift, not read from a manual. That is where the real friction shows up.",
      },
      {
        title: "We integrate rather than replace",
        description:
          "Your property system already holds the room data. We connect to it instead of asking you to migrate it into something new and hope the transition goes well.",
      },
      {
        title: "We pilot with one property",
        description:
          "A single site proves the model before a group rolls it out, which protects the rest of the estate from a bad first impression.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "PMS REST APIs",
      "Twilio / WhatsApp Business API",
      "Stripe / Razorpay",
    ],
    modulesTitle: "Modules commonly deployed",
    modules: [
      "Reservations and availability",
      "Channel manager synchronisation",
      "Rates, packages and promotions",
      "Deposits and refunds",
      "Room status and housekeeping",
      "Maintenance requests",
      "Guest profiles and preferences",
      "Revenue reporting",
      "Restaurant reservations",
      "Events and banqueting enquiry",
    ],
    relatedServices: [
      "Website Development",
      "Custom Software Development",
      "Mobile App Development",
      "Cloud Solutions",
    ],
    faqs: [
      {
        question: "Can you integrate with our existing property management system?",
        answer:
          "Usually yes. Most property systems expose an API for rates, availability and reservations. We start by checking what yours exposes and what it does not, then design around the gap. If your system has no usable API, we can usually still work through scheduled file exchange or a read-only integration.",
      },
      {
        question: "Will this replace our channel manager?", answer: "No, and it should not. Your channel manager handles distribution to booking sites, and we are not trying to make that redundant. What we build is the direct channel that sits alongside it, so guests who find you themselves, come back through your own site and book at a better rate with a direct relationship. Many properties find that a modest share of direct bookings improves net margin considerably, because you avoid commission on exactly the guests you were already paying to acquire anyway.",
      },
      {
        question: "How do you handle multiple properties?", answer: "Each property gets its own rates, availability, content and reporting, with a central view for the group. Guests book against the property they want, with availability and pricing shown per property and per room type, and the group sees occupancy, revenue and channel performance across all of them in one place. Operationally this matters too: central reservations, consistent rate rules and a shared guest profile make a group far easier to manage than several unrelated websites that each keep their own version of the truth.",
      },
      {
        question: "Can guests pay a deposit at booking?", answer: "Yes, and it is worth doing. Deposits reduce the cost of no-shows considerably, which matters in hospitality where an empty room cannot be resold on the night. We would normally take a deposit at booking, take the balance on arrival or a few days before, and set the terms clearly so there is no argument at check-in. If most of your guests are direct, a smaller deposit with a card guarantee works well. If they often book through intermediaries, collecting by card avoids transfer delays entirely.",
      },
    ],
    caseSlug: "resort-direct-booking-portal",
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
      "Selling a multi-country trip is a communication problem before it is a pricing one. The client wants to understand the route, see what it costs, and be able to approve it without a chain of emails. We build the tools that make that possible: itinerary builders that assemble live options, supplier connections that keep pricing current, and a client portal where travellers can review, approve and pay on their own.",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Traveller with a backpack looking out over a coastal landscape",
    accent: "blue",
    challengesTitle: "What agency teams tell us about",
    challenges: [
      {
        title: "Itineraries are assembled by hand",
        description:
          "A multi-city trip gets built across emails, spreadsheets and a notes app, then reformatted into a document. The effort is the same regardless of how complex the trip is.",
      },
      {
        title: "Quotes take days and go stale",
        description:
          "Pricing has to be checked against several suppliers, and by the time the proposal lands the rates have moved.",
      },
      {
        title: "Supplier changes never reach the client",
        description:
          "A flight schedule changes and nobody tells the traveller until they are already at the airport.",
      },
      {
        title: "Payments and documents move over email",
        description:
          "Deposits, passport copies and travel documents travelling by attachment is a real compliance risk, not just untidy.",
      },
      {
        title: "Nobody can see who is travelling when",
        description:
          "Departures, supplier deadlines and document status are held by whoever built the itinerary, and not always by the same person.",
      },
    ],
    solutionsTitle: "What we build for travel businesses",
    solutions: [
      {
        title: "Itinerary and quote builder",
        description:
          "Guided builders that assemble days, hotels, transport and activities into a branded proposal a consultant can send in minutes rather than rebuild each time.",
      },
      {
        title: "Supplier and rate integration",
        description:
          "Connected hotel, transport and activity suppliers, so pricing, availability and status update without anyone retyping a confirmation number.",
      },
      {
        title: "Client portal and payments",
        description:
          "A secure area where travellers confirm options, upload documents and pay deposits or balances online, with receipts issued automatically.",
      },
      {
        title: "Booking operations desk",
        description:
          "A shared view of every confirmed, pending and in-progress booking, with supplier deadlines and document status visible at a glance.",
      },
      {
        title: "Margin visibility",
        description:
          "Trackable pricing per supplier and product line, so margin is known before a booking is confirmed rather than discovered afterwards.",
      },
      {
        title: "Traveller mobile itinerary",
        description:
          "A mobile itinerary with schedules, vouchers, maps and live updates, usable without a connection once it has been downloaded.",
      },
    ],
    approachTitle: "How we approach travel builds",
    approach: [
      {
        title: "We start with the proposal",
        description:
          "The itinerary is where the value and the time are both. If we can make that document quick to produce and easy to understand, the rest of the workflow gets easier around it.",
      },
      {
        title: "We design for the traveller, not the consultant",
        description:
          "The person reading the itinerary is on a phone, possibly abroad, possibly with patchy signal. We design for them first.",
      },
      {
        title: "We connect one supplier properly before five badly",
        description:
          "We integrate in depth with the partners that matter most, rather than superficially with all of them.",
      },
      {
        title: "We keep the data in one place",
        description:
          "A booking should not live in a proposal, an inbox and a spreadsheet. We make the system the single record and everything else a view of it.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supplier REST APIs",
      "Stripe / Razorpay",
      "Resend",
      "AWS",
    ],
    modulesTitle: "Modules commonly deployed",
    modules: [
      "Itinerary builder",
      "Quote and proposal builder",
      "Supplier rate feeds",
      "Availability and status sync",
      "Client document portal",
      "Online deposits and payments",
      "Booking operations desk",
      "Margin and commission tracking",
      "Traveller mobile itinerary",
      "Post-trip follow-up",
    ],
    relatedServices: [
      "Custom Software Development",
      "Website Development",
      "E-commerce Development",
      "Mobile App Development",
    ],
    faqs: [
      {
        question: "Can you connect to our existing suppliers?", answer: "In most cases yes. Hotels, transport providers and activity operators increasingly expose APIs, and we work with the ones you already use so your itinerary stays accurate without anyone retyping confirmations. Where a supplier does not have an API, we usually connect through a scheduled data exchange rather than leaving it manual. We will tell you clearly which suppliers are live integrations and which are handled by a person, so your team knows where the reliability lies and can plan the busy season accordingly.",
      },
      {
        question: "Will clients need to create an account?", answer: "Not to view an itinerary or pay a deposit. We design the client journey so a guest can approve and pay from a link in an email, in one or two clicks, without remembering a password. Accounts only appear where there is a genuine reason for a returning relationship, such as a stored profile, loyalty history, repeated bookings or a multi-trip account. Asking someone to register before they have got any value tends to cost more conversions than it gains, so we earn the account rather than demand it.",
      },
      {
        question: "How do you handle multiple currencies?", answer: "The system stores amounts in a base currency and converts for display, with the conversion rate recorded against each quote so the margin calculation stays accurate rather than being quietly eroded by later rate movements. Payment is taken in the currency the traveller chooses where the provider supports it, and your settlement currency is confirmed during design. For contracts priced in your home currency we record the rate used at the point of booking, which makes a later disagreement about what was agreed straightforward to resolve.",
      },
      {
        question: "Can clients pay in instalments?", answer: "Yes. A deposit and balance structure is common and straightforward to support, including automatic reminders for the outstanding balance before departure, a clear record of what is paid and when, and a defined policy for refunds and cancellations shown before the guest commits. We agree the percentages and timings with you before building, and we keep the payment step simple so the second instalment is easy to complete. The goal is that the balance is paid on time without anyone having to chase it by hand.",
      },
    ],
    caseSlug: "b2b-crm-sales-automation",
    caseNote:
      "An illustrative concept project showing how a travel business can manage enquiries, quotes and clients in one connected pipeline.",
  },
  {
    slug: "retail-and-ecommerce",
    name: "Retail and E-commerce",
    navLabel: "Retail & E-commerce",
    short:
      "Storefronts, checkout and stock synchronisation that keep online and offline in step.",
    headline: "Commerce that works on the shop floor as well as at the checkout.",
    intro:
      "Retail runs on two things: knowing what you have, and getting people to complete a purchase without friction. We build both sides — storefronts that load fast on a phone and a checkout that does not interrogate the customer, plus the operational systems behind them that keep stock accurate across every channel you sell through.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Shop interior with clothing racks and a clean counter",
    accent: "lime",
    challengesTitle: "What retail teams tell us about",
    challenges: [
      {
        title: "Three systems, three stock numbers",
        description:
          "The website, the warehouse and the shop floor each hold a different view. Somebody spends the week reconciling them and occasionally a customer is told an item is in stock when it is not.",
      },
      {
        title: "Checkout loses people at the last step",
        description:
          "Customers reach payment and then have to create an account, re-enter an address they already gave, or discover the delivery cost at the final moment.",
      },
      {
        title: "Pricing is maintained by hand in every channel",
        description:
          "A promotion applied in one place and forgotten in another produces margin that nobody can explain later.",
      },
      {
        title: "Peak trading overwhelms manual processes",
        description:
          "Order handling and picking were designed for a normal week. A sale exposes every step that relies on somebody walking to a printer.",
      },
      {
        title: "Returns have no connected customer record",
        description:
          "A returned item is processed without reference to what that customer has bought before, or whether they are still active.",
      },
    ],
    solutionsTitle: "What we build for retail",
    solutions: [
      {
        title: "E-commerce storefront",
        description:
          "Fast, accessible storefronts with product pages that answer real questions, sensible search, and merchandising that supports bundles and upsells.",
      },
      {
        title: "Checkout and payments",
        description:
          "Guest checkout, address lookup, multiple payment methods and wallets, and honest delivery information shown before the customer commits rather than after.",
      },
      {
        title: "Inventory synchronisation",
        description:
          "Stock shared across store, warehouse and online channels, with reservations so a sale in one place reduces availability everywhere.",
      },
      {
        title: "Warehouse and fulfilment",
        description:
          "Picking, packing, dispatch and returns workflows with barcode scanning and operational dashboards that show where a backlog is building.",
      },
      {
        title: "Pricing and promotion engine",
        description:
          "Rules for regional pricing, tax, currency and campaigns applied consistently wherever the customer shops.",
      },
      {
        title: "Customer and loyalty",
        description:
          "Customer profiles, loyalty tiers and personalised offers connected to the same record as in-store service.",
      },
    ],
    approachTitle: "How we approach retail builds",
    approach: [
      {
        title: "We fix stock before we add features",
        description:
          "Everything else is undermined by inventory that is wrong. Where channels disagree, that gets resolved first.",
      },
      {
        title: "We measure the checkout on real devices",
        description:
          "Checkout work is measured in seconds and field errors. We test on mid-range phones because that is where the majority of your customers are.",
      },
      {
        title: "We rehearse the peak",
        description:
          "Before a sale or a launch, we load test the path that matters — browse, basket, checkout, fulfilment — so the busy period is not the first time it runs.",
      },
      {
        title: "We make merchandising independent",
        description:
          "Your team should be able to add a product, adjust a price and publish a campaign without raising a ticket.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Shopify Storefront API",
      "Stripe / Razorpay / PayPal",
      "Redis",
      "Edge CDN",
    ],
    modulesTitle: "Modules commonly deployed",
    modules: [
      "Catalogue and product content",
      "Search and merchandising",
      "Cart and checkout",
      "Payments, wallets and instalments",
      "Order management",
      "Inventory synchronisation",
      "Warehouse and fulfilment",
      "Returns and refunds",
      "Pricing and promotions",
      "Loyalty and CRM",
    ],
    relatedServices: [
      "E-commerce Development",
      "ERP Development",
      "Website Development",
      "SEO Services",
    ],
    faqs: [
      {
        question: "Should we build our store or use Shopify?",
        answer:
          "Shopify is the right call when your catalogue is straightforward and the standard themes meet your needs — it gets you trading quickly and cheaply. A custom build earns its cost when your products are complex, your pricing or stock rules are unusual, your brand needs a design the templates cannot reach, or when you need specific connections to your warehouse and ERP. We work with both and will recommend whichever gets you the right result.",
      },
      {
        question: "How do you handle a busy trading period?", answer: "We test it before it happens. Load testing on the browse, basket and checkout path, with caching and rate limits tuned, means the sale is not the first time those paths carry real traffic. We also agree what happens if something does fail: what the customer sees, whether an order is preserved, how the team is alerted, and who decides to pause the campaign. That last part matters as much as the technical work, because a sale that fails silently is worse than a full stop that everyone is watching for.",
      },
      {
        question: "Can the store talk to our existing stock system?", answer: "Yes, and it should. If you already have stock in an ERP or warehouse system, that remains the source of truth and the store reads from it, while orders and returns flow back. A separate stock system inside the website is how overselling happens, and an oversold product on a busy day costs you a cancellation, a bad review and a customer you cannot get back. Where the source system only offers exports, we use a scheduled exchange with reconciliation so the numbers are checked rather than assumed.",
      },
      {
        question: "Do you handle international selling and tax?", answer: "Yes. We configure tax and shipping by destination, integrate the payment methods your customers use in each market, and check the customer-facing policies your payment provider and the relevant law require before launch. That usually means displaying prices clearly, stating who bears the cost of duties, and handling refunds and returns in a way that matches the rules of each market. Where tax thresholds or registration obligations exist, we flag them as something for your accountant rather than pretending software decides the answer.",
      },
    ],
    caseSlug: "retail-erp-warehouse-dashboard",
    caseNote:
      "An illustrative concept project showing how a multi-store retailer can run stock, fulfilment and reporting from one system.",
  },
  {
    slug: "startups",
    name: "Startups",
    navLabel: "Startups",
    short:
      "Fast, lean product engineering that turns a first version into a fundable, scalable platform.",
    headline: "Ship the first version quickly. Build for the next ten years.",
    intro:
      "A startup needs momentum now and foundations later, and those two things are in tension more often than people admit. We work in short cycles to get something real in front of users, while keeping the architecture clean enough that the next stage is an evolution rather than a rewrite. The code you raise against should not be a liability when the company is ten times bigger.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Small team in conversation around a table in a bright workspace",
    accent: "magenta",
    challengesTitle: "What startup teams tell us about",
    challenges: [
      {
        title: "Building before validating",
        description:
          "Months spent on features that nobody asked for, while the assumption the whole product rests on is still untested.",
      },
      {
        title: "Infrastructure decisions before they matter",
        description:
          "Weeks lost deciding on a database and a deployment platform when the decision could have been deferred and would probably have been made differently.",
      },
      {
        title: "A prototype that cannot become a product",
        description:
          "The demo works, but the code underneath has no tests, no structure and no way to add the second feature without breaking the first.",
      },
      {
        title: "No engineering process at all",
        description:
          "Which works fine until the first hire arrives and has no idea how anything is deployed or why anything is built the way it is.",
      },
      {
        title: "Technical due diligence with no notice",
        description:
          "An investor or a large client asks for architecture documentation, a security review and an honest account of technical risk — and there is nothing to show.",
      },
    ],
    solutionsTitle: "What we build for startups",
    solutions: [
      {
        title: "Discovery sprints",
        description:
          "A short, structured engagement that reduces a business idea to a testable first release with success criteria agreed before anything is built.",
      },
      {
        title: "MVP engineering",
        description:
          "The smallest version of the product that delivers the core value, written with production-quality code, tests and a deployment pipeline from the first commit.",
      },
      {
        title: "Rapid iteration",
        description:
          "Two-week cycles with a demo at the end of each, so feedback arrives while the code is still cheap to change.",
      },
      {
        title: "Cloud and scaling readiness",
        description:
          "Infrastructure that starts inexpensive and scales predictably, with monitoring, backups and deployment automation set up before they are needed.",
      },
      {
        title: "Due diligence support",
        description:
          "Architecture documentation, environment diagrams and a candid assessment of technical risk for investors, partners and enterprise buyers.",
      },
      {
        title: "Team extension",
        description:
          "Engineers embedded alongside your team, bringing review, testing and process without imposing a heavyweight methodology.",
      },
    ],
    approachTitle: "How we approach startup work",
    approach: [
      {
        title: "We look for the riskiest assumption first",
        description:
          "The thing most likely to invalidate the business is built and tested first, while there is still budget and time to respond to what you learn.",
      },
      {
        title: "We write down decisions as we go",
        description:
          "Your future team, or a due diligence process, will need to know why things are the way they are. Architecture decisions recorded at the time are worth far more than a summary written a year later.",
      },
      {
        title: "We keep the first version small on purpose",
        description:
          "Restraint is a technical decision as much as a commercial one. A smaller surface area is cheaper to change and easier to explain to a customer.",
      },
      {
        title: "We tell you when to stop building",
        description:
          "If a feature is not moving the metric you care about, that is worth knowing before you spend the next month on it.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma / Drizzle",
      "Vercel / AWS",
      "Docker",
      "GitHub Actions",
    ],
    modulesTitle: "Ways we can help",
    modules: [
      "Discovery and validation sprints",
      "MVP architecture and build",
      "Rapid feature iteration",
      "Design systems and interface kits",
      "API and integration layer",
      "Deployment pipelines and DevOps",
      "Analytics and product instrumentation",
      "Due diligence preparation",
      "Security and readiness review",
      "Team extension",
    ],
    relatedServices: [
      "Custom Software Development",
      "Mobile App Development",
      "Cloud Solutions",
      "Website Development",
    ],
    faqs: [
      {
        question: "How do you keep costs manageable for an early-stage company?", answer: "We scope tightly, work in short cycles and build on infrastructure that starts inexpensive. You can change direction after two weeks having spent two weeks, rather than after six months and a large sum. We will also tell you when something you have asked for is not worth building yet, which is uncomfortable in the moment and usually saves real money later. Infrastructure is a good example: we start with a managed service that is cheap to run and easy to change, and only move to something more elaborate when the load or the requirement justifies it.",
      },
      {
        question: "Will the code be suitable to raise against or to hand to a later team?", answer: "Yes. That is part of how we build rather than something added later: structured code, automated tests, version control discipline and a deployment pipeline from the beginning. When due diligence arrives we can produce the documentation, show the commit history and walk an investor or acquirer through the architecture and the test coverage without preparing it on the spot. It also protects you as a customer, because if you decide not to continue with us, another team can read the code and take it on, which is rarely true of small agency projects.",
      },
      {
        question: "Can you work with our existing technical co-founder or team?", answer: "Yes, and we prefer it. Our role is usually to complement rather than replace, adding delivery capacity, senior review and the engineering practices a small team does not have time to build, such as automated testing, deployment pipelines and incident handling. We are explicit about which parts we own, and we work in the same repository, with the same tools and the same standups, so there is no second set of facts and no communication gap. If your team is strong enough, we can take on a defined piece of the roadmap and let you own the rest.",
      },
      {
        question: "What happens if the product changes direction?", answer: "That is expected, and it is what the short cycles are for. Architecture decisions are recorded as they are made, so the reasoning survives a pivot instead of being rediscovered from scratch. We keep the layers loosely coupled, so parts you no longer need can be removed without a rewrite, and we avoid building ahead of what you have actually confirmed. A pivot then usually means redirecting effort rather than restarting, and we will be straight with you about which parts of the earlier work genuinely carry over and which do not.",
      },
    ],
    caseSlug: "ecommerce-storefront-and-checkout",
    caseNote:
      "An illustrative concept project showing how a young commerce brand can launch a fast storefront with a clean path to scale.",
  },
  {
    slug: "small-and-medium-businesses",
    name: "Small and Medium Businesses",
    navLabel: "Small & Medium Businesses",
    short:
      "Practical systems that give lean teams the control larger organisations take for granted.",
    headline: "Enterprise-grade discipline, sized for a lean team.",
    intro:
      "Small and medium businesses often have complicated operations and simple tools. That gap is where time, money and good customer relationships leak out. We close it with systems a team of five can run without a dedicated IT department, scoped so the return is visible within a year rather than argued about for longer.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Colleagues talking in a modern office with large windows",
    accent: "teal",
    challengesTitle: "What SME teams tell us about",
    challenges: [
      {
        title: "Business-critical work sits in one inbox",
        description:
          "Orders, quotes and customer questions all arrive in the same place, handled by whoever is free. Nothing is tracked and nothing is missed quietly enough to notice.",
      },
      {
        title: "Overlapping subscriptions, unused features",
        description:
          "Three tools that each do part of the job, with a plan tier bought for a feature nobody opened after the first month.",
      },
      {
        title: "Processes live in people's heads",
        description:
          "Which works until somebody is on leave, and then the work stops rather than slowing down.",
      },
      {
        title: "Cash flow is visible too late",
        description:
          "Who owes what, and when it is due, becomes clear during a bad week rather than at the end of the month.",
      },
      {
        title: "Technology decisions get made under pressure",
        description:
          "A subscription gets renewed, a broken system gets patched, and there is no overall plan connecting any of it to the business plan.",
      },
    ],
    solutionsTitle: "What we build for SMEs",
    solutions: [
      {
        title: "Business management system",
        description:
          "One operational system for customers, orders, jobs, tasks and money, replacing a patchwork of spreadsheets, PDFs and shared drives.",
      },
      {
        title: "Website and enquiry handling",
        description:
          "A credible website with structured enquiry forms that route to the right person with the full context attached and land in a system rather than an inbox.",
      },
      {
        title: "Process and workflow design",
        description:
          "We document how work actually moves, then encode the routine parts, so the team spends its time on exceptions and customers instead of re-keying data.",
      },
      {
        title: "Finance and cash-flow visibility",
        description:
          "Straightforward reporting on receivables, payables and pipeline, so decisions are made on current information rather than last quarter's.",
      },
      {
        title: "Team and access management",
        description:
          "Onboarding checklists, clear role definitions and periodic access reviews that keep a growing team both secure and consistent.",
      },
      {
        title: "Phased technology roadmap",
        description:
          "A prioritised, costed plan across three horizons, so technology investment follows business reality rather than a supplier's pitch.",
      },
    ],
    approachTitle: "How we approach SME work",
    approach: [
      {
        title: "We start with the week that keeps going wrong",
        description:
          "There is usually one recurring frustration that costs more than any software licence. We find that first, because it produces the fastest return and it builds internal confidence for what comes next.",
      },
      {
        title: "We build for the team that exists",
        description:
          "Not the team you might hire in two years. If a process needs three people to operate, a business with five people cannot use it, however good the design is.",
      },
      {
        title: "We keep the tool count down",
        description:
          "Every system you add is a cost, a password and a thing to maintain. Where we can remove a subscription rather than add one, we will say so.",
      },
      {
        title: "We make it survivable without us",
        description:
          "Documentation, training and a system your team can administer. We would rather you could stop paying us than feel unable to.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Microsoft 365 / Google Workspace",
      "Stripe / Razorpay",
      "AWS",
      "Docker",
    ],
    modulesTitle: "Commonly deployed",
    modules: [
      "CRM and enquiry management",
      "Quoting and invoicing",
      "Order and job tracking",
      "Expenses and claims",
      "Team rosters and attendance",
      "Document control",
      "Client portal",
      "Website and lead capture",
      "Reporting dashboards",
      "Technology roadmap",
    ],
    relatedServices: [
      "Website Development",
      "CRM Development",
      "ERP Development",
      "IT Support and Technical Services",
    ],
    faqs: [
      {
        question: "We are small — is this going to be too much?",
        answer:
          "Not if it is scoped properly. The first project we do together is usually small: one process, fixed properly, with a visible result inside a couple of months. Systems only get heavy if they are built as if the business were large from day one, and we do not recommend that.",
      },
      {
        question: "Can we start with just a website?", answer: "Yes, and often it makes sense to. A good website with structured enquiry handling is a legitimate first step, and it is where most of the immediate value usually sits, because leads that arrive clearly and get responded to promptly convert better than leads lost in an inbox. We will tell you honestly if that is enough for now. Sometimes a business needs an internal tool rather than a website, and in that case we will say so rather than take on a project that will not move the number that matters.",
      },
      {
        question: "What does this cost relative to a subscription tool?",
        answer:
          "Custom work costs more up front and usually costs less over time, because it fits rather than fights. The honest comparison is against the hours your team currently spends working around the software, which is usually the larger number. We can present it either way so you can decide with the real figures.",
      },
      {
        question: "Do we need an internal IT person to manage this?", answer: "No. Every system we build is designed to be administered by a business user with a bit of training, because the people who understand the work are rarely the people with the time to learn administration. That means sensible defaults, roles rather than raw permission lists, and a setup that does not need a specialist to operate. If we conclude you do need somebody in that role, usually because of scale, compliance or genuinely complex operations, we will tell you plainly and can help you find and prepare them.",
      },
    ],
    caseSlug: "b2b-crm-sales-automation",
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
      "At enterprise scale, technology decisions carry regulatory weight, procurement scrutiny and operational risk. We design integrated platforms, modernise legacy estates methodically, and build in the governance, documentation and access controls that large organisations are required to demonstrate — while keeping the business able to move at speed.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Open-plan corporate office with a long shared desk",
    accent: "blue",
    challengesTitle: "What enterprise teams tell us about",
    challenges: [
      {
        title: "Core systems held together by undocumented integrations",
        description:
          "A handful of interfaces nobody fully understands, which nobody wants to touch because the consequence of breaking one is unclear.",
      },
      {
        title: "Migration programmes that stall",
        description:
          "Legacy dependencies were never mapped properly, so the project discovers them late, one at a time, each one adding months.",
      },
      {
        title: "Regional offices running conflicting processes",
        description:
          "Each region has its own version of the process and its own master data, so consolidation becomes a reconciliation exercise rather than a decision.",
      },
      {
        title: "Audit findings tracing back to manual process",
        description:
          "Something was done correctly by someone, but there is no record of it, which is indistinguishable from something not being done.",
      },
      {
        title: "Modern initiatives fighting a legacy estate",
        description:
          "A new customer portal or data platform cannot launch because it depends on a system that has not changed in eight years and cannot be changed safely.",
      },
    ],
    solutionsTitle: "What we build for enterprises",
    solutions: [
      {
        title: "Enterprise architecture",
        description:
          "Target architecture and a pragmatic migration roadmap, sequenced so each release delivers business value rather than simply moving risk around.",
      },
      {
        title: "Legacy modernisation",
        description:
          "Strangler-pattern migration with an API layer and gradual data extraction, retiring old systems without a big-bang cutover.",
      },
      {
        title: "Integration platform",
        description:
          "Reliable service integration across ERP, CRM, finance and commerce, with monitoring and replayable handling of failures.",
      },
      {
        title: "Governance and compliance",
        description:
          "Access control models, audit trails, data residency planning and documentation that satisfy internal audit and external regulators.",
      },
      {
        title: "Data and analytics platform",
        description:
          "Consolidated, governed data with self-service reporting, so decisions stop depending on ad-hoc extracts prepared by whoever has the time.",
      },
      {
        title: "Change and enablement",
        description:
          "Rollout by region and business unit, with training and communication treated as part of the programme rather than an afterthought.",
      },
    ],
    approachTitle: "How we approach enterprise work",
    approach: [
      {
        title: "We map the estate before we plan the target",
        description:
          "Most failed migrations fail because nobody knew what depended on what. We build that dependency map first, even though it is unglamorous work.",
      },
      {
        title: "We go live in increments",
        description:
          "Each release retires or replaces a defined piece and delivers something usable. That keeps progress visible and keeps the business engaged rather than waiting for a single date.",
      },
      {
        title: "We treat documentation as a deliverable",
        description:
          "Architecture decision records, interface contracts, data dictionaries and runbooks are produced as part of the work, because they are what an audit will ask for.",
      },
      {
        title: "We plan for the handover deliberately",
        description:
          "Whether the system ends up with your internal team or with us, that should be a designed outcome rather than something decided in a hurry at the end.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Java / Kotlin / .NET",
      "Node.js",
      "React / Next.js",
      "PostgreSQL / SQL Server",
      "Kafka",
      "Kubernetes",
      "AWS / Azure",
      "Terraform",
      "OpenTelemetry",
    ],
    modulesTitle: "Commonly deployed",
    modules: [
      "Target architecture and roadmaps",
      "Legacy migration and decommissioning",
      "API and integration platform",
      "ERP and finance consolidation",
      "Data governance and warehousing",
      "Identity and access management",
      "Compliance, audit and policy controls",
      "Multi-region deployment",
      "Enterprise reporting",
      "Change and enablement",
    ],
    relatedServices: [
      "ERP Development",
      "Custom Software Development",
      "Cloud Solutions",
      "IT Support and Technical Services",
    ],
    faqs: [
      {
        question: "Can you work within our procurement and vendor process?", answer: "Yes. We are comfortable with security questionnaires, architecture review panels, background checks and vendor onboarding processes, and we will return the paperwork honestly rather than optimistically. Where we cannot meet a requirement, we will say so before you have committed to anything, so you are not left with a surprise later. Our own documentation is written for this purpose: the data flows, the retention rules and the access model are described clearly enough for your team or your auditors to review without asking us for a translation.",
      },
      {
        question: "How do you handle data residency requirements?", answer: "We deploy in the regions you require and keep the data in the jurisdiction you specify, and we will confirm the actual region in writing rather than implying it. Where a feature needs to be evaluated against a residency constraint, such as an email provider, an error-tracking service or a support tool, we identify it during design rather than at launch. Some jurisdictions also place limits on transferring certain data abroad even when the primary system is local, and those are the cases worth documenting early, before any data has been collected.",
      },
      {
        question: "Do you work alongside internal IT teams?", answer: "Frequently. We can lead a workstream, supply specialist capability such as integration or data engineering, or work as an extension of your existing team. We are explicit about which parts we own and which we support, and we work in your tools, in your repositories and in your ceremonies rather than running a parallel process you have to reconcile. This arrangement works particularly well when your internal team knows the domain deeply and the specialist capability is the gap. It also means your team builds familiarity with the system, which matters for the day we are no longer involved.",
      },
      {
        question: "What happens to the old systems?", answer: "Decommissioning is planned from the beginning, not left at the end. We define what has to be migrated, what can be retired, what must be retained for audit, and in what order things switch over, so nothing critical is left running on a system nobody is maintaining. The data is documented and exported in a durable format before the old system is switched off, and access to it is removed properly rather than left open by habit. A clean retirement is also where the cost savings usually appear, because running two systems is rarely free.",
      },
    ],
    caseSlug: "retail-erp-warehouse-dashboard",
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
      "Professional firms win on judgement and lose on administration. The paperwork, the chasing and the re-keying eat the time that should go to the work itself, and every document moving by email attachment is a risk the firm carries without realising it. We build the systems that remove both problems without removing the personal relationship that wins the work.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Two professionals reviewing paperwork together at a desk",
    accent: "cyan",
    challengesTitle: "What practice teams tell us about",
    challenges: [
      {
        title: "Onboarding depends on one person remembering",
        description:
          "Every new client goes through a sequence of steps that lives in a partner's head. When they are busy, clients wait and the fee slips.",
      },
      {
        title: "Documents arrive through untracked email",
        description:
          "Requests for information, and the responses, sit in threads. Nobody can say what was received, when, or whether it was complete.",
      },
      {
        title: "Fixed-fee engagements tracked in spreadsheets",
        description:
          "Time is captured but not tied to a budget, so the point at which an engagement stops being profitable is discovered after the fact.",
      },
      {
        title: "Compliance dates held in people's memories",
        description:
          "Deadlines, renewals and review dates are the kind of thing that cannot be remembered reliably, and the consequences are disproportionate.",
      },
      {
        title: "Every proposal is built from scratch",
        description:
          "Fee structures and engagement letters are retyped for each client, which is slow and introduces exactly the kind of error that is embarrassing to find.",
      },
    ],
    solutionsTitle: "What we build for professional practices",
    solutions: [
      {
        title: "Client portal",
        description:
          "A secure, branded space for documents, messages and engagement status, replacing attachments moving by email.",
      },
      {
        title: "Workflow automation",
        description:
          "Repeatable checklists and approval chains for engagement setup, review and sign-off, applied the same way every time regardless of who is doing it.",
      },
      {
        title: "Time and fee tracking",
        description:
          "Timesheets tied to engagements and budget thresholds, so scope creep becomes visible while it can still be discussed.",
      },
      {
        title: "Compliance and deadline calendar",
        description:
          "Obligations, renewals and review dates tracked centrally with automatic reminders and a named owner on each one.",
      },
      {
        title: "Proposals and engagement letters",
        description:
          "Reusable templates with fee options, scope statements and e-signature, so a proposal goes out in hours rather than days.",
      },
      {
        title: "Practice analytics",
        description:
          "Utilisation, realisation, fee mix and client concentration reporting at both partner and practice level.",
      },
    ],
    approachTitle: "How we approach professional practices",
    approach: [
      {
        title: "We start with the client experience",
        description:
          "If clients have to chase documents, the practice looks disorganised regardless of the quality of the advice. The portal is usually the first thing that pays off.",
      },
      {
        title: "We make compliance the default, not the exception",
        description:
          "Deadlines and checklists live in the system with an owner attached. The point is that no obligation depends on one person remembering it.",
      },
      {
        title: "We keep the relationship personal",
        description:
          "Automation removes the clerical work, not the conversation. Clients should still feel they are dealing with a person, and the software should stay behind the scenes.",
      },
      {
        title: "We handle sensitive data carefully",
        description:
          "Client documents are among the most sensitive information a practice handles. Encryption, access controls and audit trails are part of the build rather than added afterwards.",
      },
    ],
    technologiesTitle: "Typical stack",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Azure Blob / S3",
      "DocuSign / Adobe Sign",
      "Microsoft 365",
      "Resend",
    ],
    modulesTitle: "Commonly deployed",
    modules: [
      "Client portal and secure messaging",
      "Document requests and sign-off",
      "Engagement checklists",
      "Time and fee tracking",
      "Budget monitoring",
      "Proposal and engagement letters",
      "Compliance calendar",
      "Knowledge base",
      "Practice analytics",
      "Billing and collections",
    ],
    relatedServices: [
      "Website Development",
      "CRM Development",
      "Custom Software Development",
      "IT Support and Technical Services",
    ],
    faqs: [
      {
        question: "Will a client portal really be used?",
        answer:
          "It is used when it removes work from the client as well as from you. If the portal only exists for us to upload files into, it will not be. We design it so a client can do the thing they came to you to do, and the administrative benefit follows from that.",
      },
      {
        question: "How do you handle confidential client material?", answer: "Documents are encrypted in transit and at rest, access is granted per client and per role, and every view is logged. Where a client has contractual requirements, we work to them as a baseline rather than as an upgrade to be negotiated later. For work involving identifiable client records we limit who can see the material, keep it out of shared development environments where possible, and remove working copies once the task is complete. We would also be willing to sign a confidentiality agreement covering the engagement, if that is what your own process expects.",
      },
      {
        question: "Can this integrate with our accounting software?", answer: "Yes. We usually connect billing and time capture to the accounting package the practice already runs, so time captured in the practice system flows straight into invoicing without being re-entered by somebody at the end of the month. The same applies to expenses, retainer renewals and trust accounting, where the reconciliation rules matter and the package that already holds the history should keep holding it. Where the integration is not straightforward, we will tell you what is realistic and what will still need a manual step rather than promise automation that breaks at month end.",
      },
      {
        question: "What if we are a very small team?", answer: "That is a common starting point, and we will not push you toward a bigger system than you need. We would begin with the client portal and document handling, the two areas that take the most time and carry the most risk, and add workflow automation once those are working reliably. Small teams usually benefit most from removing duplicate entry and chasing, not from features they will never use. As you grow, the same foundation should extend, and we keep the design simple enough that a small number of people can hold it in their heads.",
      },
    ],
    caseSlug: "b2b-crm-sales-automation",
    caseNote:
      "An illustrative concept project showing how a professional firm can streamline onboarding and keep a clean client pipeline.",
  },
];

export const getIndustry = (slug: string) =>
  industries.find((i) => i.slug === slug);
