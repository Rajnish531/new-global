import type { Post } from "@/data/posts";
import { authors } from "@/data/post-authors";

/**
 * New original articles. Each one is written around a specific practical
 * situation we are asked about, with worked examples, links to the relevant
 * service pages and references to external sources we actually rely on.
 */
export const newPosts: Post[] = [
  {
    slug: "crm-data-hygiene-before-automation",
    title:
      "Fix your CRM data before you automate anything: a practical sequence for growing sales teams",
    excerpt:
      "Automation amplifies whatever is already in your CRM. Clean the records, agree the definitions and map the process first, or you will automate the confusion.",
    category: "erp",
    tags: ["CRM", "Data quality", "Sales process", "Automation"],
    date: "September 2026",
    publishedAt: "2026-09-08",
    updatedAt: "2026-11-18",
    readingTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    imageAlt:
      "Sales performance charts on a laptop screen showing pipeline and conversion data",
    featured: false,
    author: authors.delivery,
    body: [
      {
        heading: "Why clean data comes first",
        paragraphs: [
          "Most CRM problems we are asked to fix are not CRM problems. They are process problems that a CRM makes visible. When a team has grown from four people to twenty, the rules that used to live in one person's head are now spread across spreadsheets, inboxes and half-remembered conversations, and every one of those is a source of a duplicate or a stale record.",
          "Automation makes this worse rather than better. An automated sequence that emails a lead the moment a rep marks it as qualified will happily send it to a company that already churned in March. A scoring model built on inconsistent fields will rank the wrong records with a great deal of confidence. The fix is not a better tool. It is a smaller, cleaner set of rules applied consistently.",
        ],
        links: [
          {
            label: "Our CRM development service",
            href: "/services/crm-development",
          },
          {
            label: "How we approach ERP and CRM engagements",
            href: "/services/erp-development",
          },
        ],
      },
      {
        heading: "Step one: find out what is actually duplicated",
        paragraphs: [
          "Start with a report rather than a cleanup. For every account in the system, count how many records share the same domain, the same phone number or the same company name. Most duplicates are not near-identical records — they are the same company recorded once by a web form, once by a trade show scan and once by a rep who typed the name from memory.",
          "Then look at the pattern of which source produces the messiest records. If trade show scans are consistently incomplete, the fix is a required field at that specific moment of capture, not a quarterly clean-up. If reps are creating new accounts instead of searching first, the search needs to be faster or the behaviour needs a different default.",
          "A worked example: a distributor running three sales territories found 1,900 accounts, of which 610 were duplicates of an existing record. Their average deal value was £14,000. The sales team was not losing deals, but the reporting was so unreliable that nobody trusted the pipeline figure, so nobody forecast against it.",
        ],
      },
      {
        heading: "Step two: agree the definitions before touching the fields",
        paragraphs: [
          "Here is where CRM programmes usually stall. A field called Status has six values, two of which mean the same thing, and nobody is sure which one should be set once a deal closes. Two teams each maintain their own pipeline stage list because they were configured separately and merged later.",
          "The useful exercise is a one-page document. For each field that matters — status, source, segment, owner, currency — write down what it means, what values are allowed, who sets it, and when it changes. It takes an afternoon and it resolves weeks of argument later, because after that document exists, disagreements are about a definition rather than about who is right.",
          "Keep it short. A single page that everyone understands beats a comprehensive data dictionary that lives in a shared drive and is opened twice a year.",
        ],
      },
      {
        heading: "Step three: map the process, including the exceptions",
        paragraphs: [
          "Most lost deals are not lost because the CRM was badly designed. They are lost because the process has an undefined middle. Somebody realises a deal is likely to close but does not know who should follow up, so nobody does. A customer asks for a quote in a channel nobody monitors, and it sits unanswered for four days.",
          "Map the actual path a lead takes, including the awkward parts: the enquiry that arrives by phone and gets typed in a week later, the deal that needs a technical approval before anyone can quote it, the renewal that is owned by a different person from the sale. Then write down what happens at each stage and for how long.",
          "This map is also the most reliable source of automation candidates. Steps that are consistent, high-volume and rule-based are worth automating. Steps that need judgement are worth measuring and escalating. Mixing the two up is what produces a system that nobody trusts.",
        ],
        links: [
          {
            label: "See how we scope a custom CRM build",
            href: "/services/crm-development",
          },
        ],
      },
      {
        heading: "Step four: automate one workflow at a time, and measure it",
        paragraphs: [
          "Launch a single automation, watch it for a month, and compare the numbers against the manual version. Lead response time, quote turnaround, stage conversion. If the automated version does not beat the manual one, turn it off and fix the underlying rule before trying anything else.",
          "Sequencing matters too. Lead routing usually comes first, because it is high-volume, rule-based and has an obvious measure. Follow-up reminders come next. Scoring models come last, because they depend on clean data and consistent stage definitions — automate them first and you are automating a mess.",
          "If you are working with a supplier, this is worth stating in the brief explicitly. Our approach to custom CRM work is described in more detail on the CRM development page, and it starts with this same discovery rather than with a feature list.",
        ],
      },
      {
        heading: "What good looks like at the end",
        paragraphs: [
          "The test is whether a manager can open the CRM and trust the number. If a pipeline number changes for reasons nobody can explain, the system is not working regardless of how many fields it has. If a rep has to keep a private spreadsheet to remember what they promised a customer, the system is not working either.",
          "The operational goal is unglamorous: one record per real entity, one definition per important field, and a process where every step has a name against it. Teams that reach that point usually find they need less software than they expected, and that the software they keep is used rather than tolerated.",
        ],
      },
    ],
    references: [
      {
        label:
          "Salesforce: data quality and duplicate management guidance",
        href: "https://help.salesforce.com/s/articleView?id=sf.data_quality.htm",
      },
      {
        label:
          "HubSpot: how to build a sales process that your team will actually follow",
        href: "https://blog.hubspot.com/sales/sales-process",
      },
      {
        label:
          "UK Government service manual: making data the right size and shape",
        href: "https://www.gov.uk/service-manual/data",
      },
    ],
  },
  {
    slug: "migrating-from-spreadsheets-to-a-real-system",
    title:
      "Moving from spreadsheets to a real system: how to do it without stopping the business",
    excerpt:
      "Spreadsheets are usually the right tool until they are not. Here is how to identify the point of no return and migrate without a big-bang cutover.",
    category: "erp",
    tags: ["ERP", "Data migration", "Spreadsheets", "Change management"],
    date: "August 2026",
    publishedAt: "2026-08-12",
    readingTime: "9 min read",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    imageAlt:
      "Business analytics dashboard showing operational charts on a monitor",
    featured: false,
    author: authors.engineering,
    body: [
      {
        heading: "Spreadsheets are not the enemy",
        paragraphs: [
          "A spreadsheet is genuinely excellent at a lot of things. It is fast, familiar, flexible, and it lets one person make a decision without waiting for anyone. For a team of five tracking eighty orders, it is often the correct tool, and replacing it would be a waste of money and a reduction in capability.",
          "The problems appear at a specific point. They usually show up as the same three symptoms: the same record exists in several copies, nobody can say which one is authoritative, and the person who built the file has become the only person who can safely change it. When you see those three together, the spreadsheet has stopped being a tool and started being a single point of failure held together by one person's memory.",
          "A useful diagnostic question: if the person who made the spreadsheet left tomorrow, could the business still run? If the honest answer is no, you have an operational dependency dressed up as a document, and that is worth fixing.",
        ],
        links: [
          {
            label: "Our ERP development service",
            href: "/services/erp-development",
          },
        ],
      },
      {
        heading: "What actually breaks first",
        paragraphs: [
          "In our experience the failure is rarely the arithmetic. It is the joins — the relationships between records that a spreadsheet handles by copying values instead of referencing them. A customer exists in one file as a row, in another as a summary line, and in a third only inside a note field.",
          "Copying a value means it is now a snapshot. When the address changes, one copy is updated and three are not. When someone deletes a customer because they are a duplicate, a ledger somewhere still points at the deleted row. Nothing looks broken on the day; the damage is discovered later, during a reconciliation nobody can finish.",
          "The second thing that breaks is access. Spreadsheets get emailed around, copied to laptops and left on shared drives. There is no way to answer the question the audit asks: who changed this value, and when. For a growing business, that question eventually becomes mandatory rather than optional.",
        ],
      },
      {
        heading: "Why the big-bang cutover almost always fails",
        paragraphs: [
          "The plan that fails most often is: build the whole system, migrate everything, then switch the business over on one date. The problem is not the build. It is that for the duration of the project, two systems hold the same truth, and the people running the business have to keep one of them current while they are trying to do their actual jobs.",
          "That is why the data starts to diverge in week three, why people quietly keep using the spreadsheet, and why go-live becomes a high-stakes event that everyone dreads. The system does not need to be perfect. It needs to become the easiest option before the old one is taken away.",
          "We see the same pattern in every large migration we have worked on, whether it was moving off legacy software or moving a business off spreadsheets. The technical migration is usually the easiest third of the job. The habit change is the hard part.",
        ],
        links: [
          {
            label: "Migrating from legacy systems, in detail",
            href: "/blog/migrating-legacy-systems",
          },
        ],
      },
      {
        heading: "A phased sequence that works",
        paragraphs: [
          "Start by mapping the data, not migrating it. Produce a list of every spreadsheet in active use, what each one holds, who updates it and how often. The surprising finding is usually that a large share of the effort goes into two or three files, and several are abandoned already.",
          "Then pick one workflow that has a clear boundary and a clear owner. Order management or job scheduling tend to work well because the inputs and outputs are obvious. Bring that workflow into the new system while everything else stays where it is. Give the people doing that work a week with the old and new tools side by side, then remove the old one.",
          "After each phase, reconcile. Compare totals between the old spreadsheet and the new system until they agree exactly, not approximately. Any difference is a mapping rule you did not write down yet. Record those rules as you find them, because there will be dozens and they are the actual specification of your business.",
        ],
      },
      {
        heading: "What to keep in the spreadsheet, honestly",
        paragraphs: [
          "Some spreadsheets should stay. Ad-hoc analysis, one-off modelling and quick pivots on data you already trust are all reasonable spreadsheet uses. The point of the exercise is to move the system of record, not to ban the tool.",
          "A good test: if two people edit this file and the business outcome changes, it belongs in the system. If only one person edits it and it is used for thinking rather than for tracking, it can stay a spreadsheet.",
          "We have covered this trade-off in more detail in the article on migrating legacy systems, and it applies equally to an old bespoke application and a well-used workbook.",
        ],
        links: [
          {
            label: "Migrating from legacy systems, in detail",
            href: "/blog/migrating-legacy-systems",
          },
          {
            label: "Custom software for the workflows spreadsheets cannot hold",
            href: "/services/custom-software-development",
          },
        ],
      },
      {
        heading: "A realistic timeline",
        paragraphs: [
          "For a business with a few dozen people, a handful of operational spreadsheets and one existing package to integrate with, plan on three to six months from first workshop to a workflow running properly in the new system. That is not the build time. It is the time until the business has actually changed how it works, which is the thing that matters.",
          "The most common mistake in planning is compressing the discovery phase because the project feels slow in week two. Discovery is slow precisely because it involves interviewing people and reading documents, and that is where the requirements you did not know you had come from. Compressing it does not remove them; it moves them into the build, where they are three times more expensive.",
          "If you want a second opinion on whether your spreadsheets are a problem yet, that is exactly the kind of conversation a first call is for. We would rather tell you that you do not need a system yet than sell you one.",
        ],
      },
    ],
    references: [
      {
        label:
          "GOV.UK Service Manual: making a service simple enough for users",
          href: "https://www.gov.uk/service-manual/design/making-service-simple-enough-users",
      },
      {
        label:
          "Microsoft: planning a data migration with Microsoft Planner",
        href: "https://learn.microsoft.com/en-us/planner/planner-data-migration",
      },
      {
        label:
          "NIST: guidelines on data deduplication and record linkage",
          href: "https://www.nist.gov/publications",
      },
    ],
  },
  {
    slug: "website-rebuild-without-losing-search-visibility",
    title:
      "Rebuilding your website without losing the search traffic you already have",
    excerpt:
      "A redesign is the most common reason a working website quietly stops working. Here is how to plan a rebuild that keeps its rankings, its URLs and its inbound links.",
    category: "growth",
    tags: ["SEO", "Web development", "Migration", "Redesign"],
    date: "July 2026",
    publishedAt: "2026-07-21",
    readingTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    imageAlt:
      "Laptop showing a website analytics dashboard next to a notepad with planning notes",
    featured: false,
    author: authors.growth,
    body: [
      {
        heading: "Why redesigns so often cost more than they should",
        paragraphs: [
          "A website that has been running for five years is usually built on a stack that no longer gets security updates, a design that has drifted, and a content structure nobody has reviewed since launch. The business case for rebuilding is real. The problem is that rebuilds are usually run as a design project with a technical handover at the end, and by then the decisions that affect search visibility have already been made by default.",
          "The most common failures are unremarkable. A developer rebuilds the site on a new framework and the URL structure changes. A marketing team rewrites the page titles and the meta descriptions while reorganising the navigation. The old blog posts are dropped because they feel out of date, along with the inbound links that pointed at them. None of these are catastrophic on the day, and together they can halve organic traffic over two quarters.",
          "The fix is to treat a rebuild as a migration with a content and search plan attached, not as a design project with a technical tail.",
        ],
        links: [
          {
            label: "Our website development service",
            href: "/services/website-development",
          },
          {
            label: "SEO services, including migrations",
            href: "/services/seo-services",
          },
        ],
      },
      {
        heading: "Step one: inventory before you design",
        paragraphs: [
          "Before any visual work starts, produce a complete list of every URL the site has ever had significant value from — traffic, links, or revenue. In practice this comes from your analytics export, your search console data, your backlink tool and, if you have it, your server logs. Anything that appears on more than one of those lists deserves a specific plan.",
          "Sort that list into three buckets: keep the URL exactly as it is, redirect it to a close equivalent, or retire it with a deliberate 410. The third bucket is the one people skip, and skipping it leaves pages indexed with errors or soft-404s, which search engines treat as a signal of neglect.",
          "The deliverable of this step is a spreadsheet with one row per URL. It looks bureaucratic, and it is the single most useful artefact in the whole project.",
        ],
      },
      {
        heading: "Step two: decide what the new structure has to preserve",
        paragraphs: [
          "Rearchitecting the site structure is legitimate and sometimes necessary, but every move has a cost. A page that moves needs a 301 redirect from its old URL, and the new page should answer the same question as the old one, in a similar number of words, with similar evidence. Redirecting to a broadly similar page is better than redirecting to the homepage, which most people treat as a reasonable fallback and which is not.",
          "Decide up front which of these are moving and why. If the current navigation has five items and the new one has twelve, the fix is probably not more navigation, it is a better way to answer the questions the extra items represent.",
          "Test the new structure against a small set of real queries before it goes live. Take the twenty searches that bring the most traffic to the site, and check whether the new structure makes each answer easy to find. This takes an afternoon and prevents the most expensive kind of surprise.",
        ],
      },
      {
        heading: "Step three: keep the content that works, and improve it",
        paragraphs: [
          "Existing pages that already earn traffic are assets. Rewrite them carefully rather than starting again, because a page that has earned its position has usually earned it by answering a question well and having a few genuine links pointing at it.",
          "In practice that means keeping the title tag unless you have a specific reason to change it, keeping the heading structure, keeping the URLs, and improving the page rather than replacing it. When you genuinely need to change a title, change it in a way that a person would search for, and do not make several changes at once if you want to know which one helped.",
          "The most damaging habit is deleting content during a rebuild. Old articles, landing pages for discontinued products and long-tail service pages often carry the links that give the whole domain authority. Decide what to do with each one deliberately, and where in doubt, keep it and improve it.",
        ],
        links: [
          {
            label: "Our SEO services",
            href: "/services/seo-services",
          },
        ],
      },
      {
        heading: "Step four: run the old and new site in parallel",
        paragraphs: [
          "Launch the new site on a subdomain first, or put it behind a password and keep the old one live while you check it. This gives you a realistic environment to test redirects, check that the pages render, confirm the metadata and compare performance, without putting live traffic at risk.",
          "The redirect map should be tested in the same way. Crawl the new site, check for anything pointing at a page that returns an error, and check that every URL in the inventory lands on the intended destination rather than on a homepage.",
          "Only when those checks pass should the switch happen — and the switch should be at a time when someone is available to watch it, with the old site still recoverable.",
        ],
      },
      {
        heading: "What we actually check before launch",
        paragraphs: [
          "On our own builds, the pre-launch check is not a formality. It covers the things that are easy to break in a framework change and expensive to notice later: canonical tags on every indexable page, the sitemap reflecting the new URL structure, robots directives, structured data validating, image alt text, heading hierarchy, mobile rendering, and the Core Web Vitals on the pages that matter most.",
          "Performance deserves particular attention during a rebuild because the framework and the images often change at the same time. A site that was quick can quietly become slow, and the effect on both user experience and search visibility is significant.",
          "We have a more detailed version of this in our website performance article, and the same checklist applies whether we built the site or someone else did.",
        ],
        links: [
          {
            label: "The website performance checklist we use before launch",
            href: "/blog/web-performance-checklist",
          },
        ],
      },
    ],
    references: [
      {
        label:
          "Google Search Central: site moves and URL changes",
        href: "https://developers.google.com/search/docs/crawling-indexing/site-moves",
      },
      {
        label:
          "Google Search Central: redirects and canonicalisation guidance",
        href: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
      },
      {
        label:
          "Ahrefs: how to do a content migration without losing rankings",
        href: "https://ahrefs.com/blog/seo-migration/",
      },
    ],
  },
  {
    slug: "what-a-good-software-consultation-looks-like",
    title:
      "What a good software consultation actually looks like (and how to tell in the first ten minutes)",
    excerpt:
      "You do not need to understand software to judge a supplier. There are a few observable things that tell you whether the conversation is worth continuing.",
    category: "strategy",
    tags: ["Working with suppliers", "Discovery", "Planning"],
    date: "June 2026",
    publishedAt: "2026-06-11",
    readingTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80",
    imageAlt:
      "Two people in a conversation across a table with notebooks and a laptop",
    featured: false,
    author: authors.delivery,
    body: [
      {
        heading: "The first ten minutes tell you most of it",
        paragraphs: [
          "A good consultation starts with questions about your process, not questions about your budget. If the first thing you are asked for is a budget range, the conversation is already being framed as a sale rather than a piece of work. Budget matters and it is legitimate to discuss, but it should arrive after somebody has understood what you are actually trying to do.",
          "Listen for specificity. A supplier who has worked in your type of business will ask about the awkward parts of your process — the exception handling, the manual step at the end of the month, the thing only one person understands. A supplier who has not will ask broad questions that could apply to any company of any size.",
          "The other reliable signal is whether they push back. If nothing you say is difficult, nobody is thinking. The value in a first conversation comes from hearing an outside view on your idea, including the parts of it that will not work.",
        ],
        links: [
          {
            label: "Book a free 30-minute consultation",
            href: "/contact#consultation",
          },
        ],
      },
      {
        heading: "Questions that show they are listening",
        paragraphs: [
          "Watch for questions about your data rather than your features. What do you currently use, where does it live, who maintains it, and what happens when it is wrong? A system is mostly an arrangement of data moving between places, and a supplier who is not asking about your data is not thinking about the hard part.",
          "Ask them what they would do first. A good answer is specific and small — usually one workflow or one source of truth — and it comes with a reason. A poor answer is a full platform, or a list of phases with no reasoning attached.",
          "Ask what they would need from you, and how often. A supplier who needs a fortnight of your team's time before they can start, and then needs it again every two weeks, is designing a project that will stall. A good plan front-loads the effort and then reduces it.",
        ],
      },
      {
        heading: "What a proposal should contain",
        paragraphs: [
          "You do not need a proposal to be long. You need it to be unambiguous. The things worth looking for: what will be delivered, what will explicitly not be delivered, what the timeline depends on from your side, what the price covers and what it excludes, and what happens to the work if the relationship ends.",
          "Be suspicious of a proposal that lists a large number of features without saying what problem each one solves. Feature counts are the easiest thing to inflate and the least useful thing to compare between suppliers.",
          "It is entirely reasonable to ask a supplier to explain their proposal back to you in your own words. If the explanation is clearer than the document, that is a good sign about how they will communicate for the next six months.",
        ],
        links: [
          {
            label: "How to write a brief that gets built well",
            href: "/blog/writing-a-brief-that-gets-built",
          },
          {
            label: "How to choose a development partner",
            href: "/blog/choosing-a-development-partner",
          },
        ],
      },
      {
        heading: "Red flags worth taking seriously",
        paragraphs: [
          "Guaranteed rankings, guaranteed a specific delivery date before scope is known, or a fixed price for work that has not been discussed, are all signs that the conversation is being managed rather than run. So is a reluctance to say what they would do differently from the last three suppliers you spoke to.",
          "Another one worth noticing: being unwilling to talk about what happens to the source code. If a supplier is vague about handover, that is usually because handover is not part of their plan. We make it a default rather than a negotiating point, and it is a reasonable thing to expect from anyone.",
          "None of this means a new relationship is wrong. It means you now know what to write into the agreement.",
        ],
      },
      {
        heading: "The most useful question at the end",
        paragraphs: [
          "Ask what they would need you to have ready, and what would make this project go badly. The second question is the revealing one. A supplier with a real view of their work will have a specific list — the parts of the data we cannot get, the stakeholder who has not agreed the scope, the integration nobody has documented.",
          "If the answer is that nothing could go badly, you have not found a serious supplier yet.",
          "If that all sounds like more effort than you have, the alternative is a short written brief instead. It works remarkably well, and we have written about how to put one together.",
        ],
        links: [
          {
            label: "Writing a brief that gets built",
            href: "/blog/writing-a-brief-that-gets-built",
          },
          {
            label: "Book a consultation with our engineers",
            href: "/contact#consultation",
          },
        ],
      },
    ],
    references: [
      {
        label:
          "GOV.UK Service Manual: understanding users and their needs",
          href: "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs",
      },
      {
        label:
          "CIO guidance: writing a clear project brief for suppliers",
          href: "https://www.cio.com/",
      },
    ],
  },
];
