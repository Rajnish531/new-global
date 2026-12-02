export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  publishedAt: string;
  readingTime: string;
  image: string;
  author: string;
  body: { heading: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom software or off-the-shelf? A decision framework that survives the sales pitch",
    excerpt:
      "Commercial platforms are genuinely good at most things. The question is whether they are good at the specific thing that is costing you money every day.",
    category: "Strategy",
    date: "March 2025",
    publishedAt: "2025-03-18",
    readingTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80",
    author: "Global Infosoft Engineering",
    body: [
      {
        heading: "The honest starting point",
        paragraphs: [
          "Most off-the-shelf platforms are better than most custom systems. They benefit from thousands of users, dedicated product teams and years of edge-case handling. Starting a custom build because commercial software feels clunky is a decision made on the basis of the least representative part of the product.",
          "So the useful question is not custom versus packaged. It is whether the gap between what your business needs and what the package delivers is large enough to justify the cost, risk and ongoing ownership of a system you now maintain yourself.",
        ],
      },
      {
        heading: "When a custom build genuinely wins",
        paragraphs: [
          "We see a clear case for custom work when at least three of these are true. The process itself is a competitive advantage and copying a competitor's workflow would neutralise it. Manual workarounds touch revenue-critical activity every single day. The data model in the package fights the way the business actually operates. Several teams maintain parallel spreadsheets and exports to compensate. Or there is a regulatory or contractual requirement the package cannot satisfy without brittle customisation.",
          "In those cases, the cost of the workaround is not the software licence. It is the hours, the errors and the delay that accumulate quietly across a year.",
        ],
      },
      {
        heading: "A framework for the decision",
        paragraphs: [
          "First, price the workaround. Count the hours lost to manual reconciliation, double entry and reports nobody trusts. Compare that number to the realistic annual cost of the software plus the team that maintains it — including the portion of a person's time spent keeping the package running.",
          "Second, test the assumption. A structured pilot with real data will tell you more in four weeks than a feature list ever will. Third, consider the exit. If you build, you own it. That is a genuine burden, and it should be weighed honestly rather than framed as a benefit.",
        ],
      },
      {
        heading: "Where we usually land",
        paragraphs: [
          "In most engagements the right answer is hybrid. A commercial platform handles the commodity parts — email, payments, accounting — while a focused custom layer handles the process that distinguishes the business. That arrangement keeps maintenance low and still lets the differentiating workflow work properly.",
          "Whatever you decide, insist on seeing the platform with your own data before you commit. A demo with the vendor's data tells you about their business, not yours.",
        ],
      },
    ],
  },
  {
    slug: "erp-implementation-lessons",
    title: "Six ERP implementation lessons we would tell a client on day one",
    excerpt:
      "Most ERP programmes do not fail technically. They fail in the discovery phase, quietly, in ways that are entirely avoidable.",
    category: "ERP",
    date: "February 2025",
    publishedAt: "2025-02-20",
    readingTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    author: "Global Infosoft Delivery",
    body: [
      {
        heading: "Lesson one: document the process before the software",
        paragraphs: [
          "Teams are usually surprised by how much undocumented variation exists between branches, roles and shifts. That variation is real and must be represented — but it has to be a decision, not an accident discovered during configuration.",
          "Spend the time mapping how work actually happens today, including the awkward exceptions. It is the highest-leverage phase of the whole programme.",
        ],
      },
      {
        heading: "Lesson two: agree what 'live' means",
        paragraphs: [
          "A go-live date is meaningless without a definition. Does live mean the system is used by one team, or all of them? Does it mean parallel running stops? Without this agreement, a soft launch can drift for a year while the old spreadsheets quietly remain the source of truth.",
        ],
      },
      {
        heading: "Lesson three: own the data, not just the software",
        paragraphs: [
          "Historical data is where integrations surprise people. Duplicate customer records, inconsistent product codes and unmapped accounts will not resolve themselves. Cleaning is boring work, but skipping it guarantees a second project.",
        ],
      },
      {
        heading: "Lesson four: fund the change, not only the licence",
        paragraphs: [
          "Software is rarely the largest cost. Training, revised reporting, temporary parallel running and the productivity dip that always accompanies change are. If these are not budgeted, pressure lands on the timeline and the system inherits compromise.",
        ],
      },
      {
        heading: "Lesson five: pilot in the messiest location first",
        paragraphs: [
          "Running the pilot somewhere tidy gives a false sense of progress. Choose the operation with the most variation, run it there, and the design will improve everywhere else by default.",
        ],
      },
      {
        heading: "Lesson six: decide who owns the process",
        paragraphs: [
          "In every successful ERP we have delivered, one named person on the client side has had the authority to decide how a process works — including when that decision contradicts how the old spreadsheet behaved. Without that authority, the system becomes a record of disagreements instead of a tool.",
        ],
      },
    ],
  },
  {
    slug: "web-performance-checklist",
    title: "The web performance checklist we run before every launch",
    excerpt:
      "Performance work is cheapest before launch and most expensive afterwards. Here is the list we actually work through, in order.",
    category: "Engineering",
    date: "January 2025",
    publishedAt: "2025-01-22",
    readingTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    author: "Global Infosoft Engineering",
    body: [
      {
        heading: "Start with the real user, not the laptop",
        paragraphs: [
          "We test on mid-range Android devices over a throttled connection, because that is where the majority of your traffic actually sits. A fast build on a developer laptop tells you very little.",
        ],
      },
      {
        heading: "Images are usually the answer",
        paragraphs: [
          "Across most sites we audit, oversized and unoptimised images account for the largest share of transferred bytes. Modern formats, correct dimensions and responsive sources typically produce more improvement than any JavaScript optimisation we can apply.",
        ],
      },
      {
        heading: "Ship less JavaScript",
        paragraphs: [
          "Every dependency is a cost paid by every visitor on every page. We review each library against the value it provides and remove the ones that duplicate what the platform already does.",
        ],
      },
      {
        heading: "Cache at the edge and version assets",
        paragraphs: [
          "Static assets should be served from a CDN with long-lived, content-hashed filenames. Without fingerprinting you are forced into short cache lifetimes, which pushes the whole site back onto the origin.",
        ],
      },
      {
        heading: "Measure after release",
        paragraphs: [
          "Real user monitoring from day one tells you where the remaining seconds are spent. It also protects against regressions that lab testing will never surface, because your content and third-party scripts will change over time.",
        ],
      },
    ],
  },
  {
    slug: "seo-for-service-companies",
    title: "SEO for service companies: structure before content",
    excerpt:
      "Publishing more articles rarely fixes a site that cannot be crawled properly or does not answer the questions buyers actually type.",
    category: "Growth",
    date: "December 2024",
    publishedAt: "2024-12-12",
    readingTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1553484771-371a605b060b9?auto=format&fit=crop&w=1400&q=80",
    author: "Global Infosoft Growth",
    body: [
      {
        heading: "Crawlability is a design decision",
        paragraphs: [
          "Search engines can only find what the site makes easy to find. A clear hierarchy, deliberate internal linking and consistent templates do more for visibility than any amount of additional content.",
        ],
      },
      {
        heading: "One page, one intent",
        paragraphs: [
          "When a single page tries to serve a pricing question, a service explanation and a contact request, it satisfies none of them clearly. Splitting intent across focused pages is a structural improvement, not an editorial one.",
        ],
      },
      {
        heading: "Write for the questions in your sales calls",
        paragraphs: [
          "Your sales team hears the real objections every week. Those questions, phrased the way customers phrase them, make an unusually good content plan — and they align directly with what converts.",
        ],
      },
      {
        heading: "Measure enquiries, not impressions",
        paragraphs: [
          "Impressions can rise while enquiries fall. Every report we produce ties search performance to qualified enquiries so that investment decisions are made on commercial evidence.",
        ],
      },
    ],
  },
  {
    slug: "migrating-legacy-systems",
    title: "Migrating a legacy system without a big-bang cutover",
    excerpt:
      "The safest way to replace an old platform is rarely to switch everything at once. There is a well-trodden middle path.",
    category: "Engineering",
    date: "November 2024",
    publishedAt: "2024-11-14",
    readingTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    author: "Global Infosoft Engineering",
    body: [
      {
        heading: "Why big-bang migrations fail",
        paragraphs: [
          "A single cutover concentrates every unknown into one day. Any dependency nobody documented, any data quirk nobody noticed, any team that quietly changed a process last year — all of it surfaces simultaneously, with no fallback.",
        ],
      },
      {
        heading: "Put a seam in the middle",
        paragraphs: [
          "Instead of replacing the old system, place a new one beside it and let them coexist. Route new capability to the new platform while the old one keeps doing what it already does well. Introduce a thin integration layer so data moves between them deliberately.",
        ],
      },
      {
        heading: "Migrate by business capability",
        paragraphs: [
          "Choose the first slice around a complete workflow — ordering, quoting, customer records — rather than around a technical layer. A finished workflow delivers visible value and proves the architecture in production.",
        ],
      },
      {
        heading: "Retire with intent",
        paragraphs: [
          "A system that is replaced but never decommissioned stays on your infrastructure and in your support obligations for years. Plan the decommission as a milestone, not an afterthought.",
        ],
      },
    ],
  },
  {
    slug: "choosing-a-development-partner",
    title: "Seven questions to ask before choosing a development partner",
    excerpt:
      "Capability claims are easy to make. The questions below reveal how a partner actually works within the first month.",
    category: "Strategy",
    date: "October 2024",
    publishedAt: "2024-10-17",
    readingTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    author: "Global Infosoft Delivery",
    body: [
      {
        heading: "1. Who exactly will work on my project?",
        paragraphs: [
          "Ask for names, roles and how much of their time is committed. Agencies frequently substitute staff mid-project without a conversation.",
        ],
      },
      {
        heading: "2. What happens in the first four weeks?",
        paragraphs: [
          "A credible partner can describe their discovery process in detail, including the artefacts they produce. Vague answers here correlate with vague delivery later.",
        ],
      },
      {
        heading: "3. Who owns the code and the infrastructure?",
        paragraphs: [
          "The answer should be you, in writing. If a partner is vague about repository ownership and environment access, plan for dependency.",
        ],
      },
      {
        heading: "4. How is change handled?",
        paragraphs: [
          "Scope always changes. What matters is whether there is a defined, priced process for it — or whether change arrives as friction.",
        ],
      },
      {
        heading: "5. What does a bad week look like?",
        paragraphs: [
          "Ask how they handle a missed deadline or a defect found late. The quality of that answer predicts how the project handles real difficulty.",
        ],
      },
      {
        heading: "6. What do clients say after the project ends?",
        paragraphs: [
          "Ask for a reference who has moved on to a second phase. Ongoing clients say good things; continuing clients say more useful things.",
        ],
      },
      {
        heading: "7. What would you do differently?",
        paragraphs: [
          "Experienced engineers have something specific and slightly uncomfortable to say. Those who do not are either new or not listening.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
