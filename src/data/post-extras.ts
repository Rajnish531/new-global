import type { PostLink } from "@/data/posts";

/**
 * Internal links and external references added to the original articles.
 * Internal links point at the service or article a reader is most likely to
 * want next; references point at the public documentation and guidance we
 * actually relied on.
 */
export const postExtras: Record<
  string,
  { links?: PostLink[]; references?: PostLink[] }
> = {
  "custom-software-vs-off-the-shelf": {
    links: [
      {
        label: "Custom software development service",
        href: "/services/custom-software-development",
      },
      {
        label: "How we scope a custom build",
        href: "/contact",
      },
    ],
    references: [
      {
        label:
          "GOV.UK Service Manual: making a service simple enough for users",
        href: "https://www.gov.uk/service-manual/design/making-service-simple-enough-users",
      },
      {
        label: "Microsoft Azure Architecture Guide",
        href: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
      },
    ],
  },
  "erp-implementation-lessons": {
    links: [
      { label: "ERP development service", href: "/services/erp-development" },
      {
        label: "Moving from spreadsheets to a real system",
        href: "/blog/migrating-from-spreadsheets-to-a-real-system",
      },
    ],
    references: [
      {
        label:
          "GOV.UK Service Manual: running a service in private beta",
        href: "https://www.gov.uk/service-manual/agile-delivery/running-a-service-in-private-beta",
      },
      {
        label: "NIST Cybersecurity Framework 2.0",
        href: "https://www.nist.gov/cyberframework",
      },
    ],
  },
  "web-performance-checklist": {
    links: [
      { label: "Website development service", href: "/services/website-development" },
      {
        label: "Rebuilding your website without losing search traffic",
        href: "/blog/website-rebuild-without-losing-search-visibility",
      },
    ],
    references: [
      { label: "web.dev: Core Web Vitals", href: "https://web.dev/articles/vitals" },
      {
        label: "MDN Web Docs: HTTP caching",
        href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching",
      },
    ],
  },
  "seo-for-service-companies": {
    links: [
      { label: "SEO services", href: "/services/seo-services" },
      {
        label: "Digital marketing service",
        href: "/services/digital-marketing",
      },
    ],
    references: [
      {
        label: "Google Search Central: writing effective title tags",
        href: "https://developers.google.com/search/docs/appearance/title-link",
      },
      {
        label: "Google Search Central: SEO starter guide",
        href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      },
    ],
  },
  "migrating-legacy-systems": {
    links: [
      {
        label: "Custom software development service",
        href: "/services/custom-software-development",
      },
      {
        label: "Migrating from spreadsheets to a real system",
        href: "/blog/migrating-from-spreadsheets-to-a-real-system",
      },
    ],
    references: [
      {
        label: "Microsoft: planning a data migration",
        href: "https://learn.microsoft.com/en-us/planner/planner-data-migration",
      },
      {
        label:
          "GOV.UK Service Manual: running a service in private beta",
        href: "https://www.gov.uk/service-manual/agile-delivery/running-a-service-in-private-beta",
      },
    ],
  },
  "choosing-a-development-partner": {
    links: [
      {
        label: "What a good software consultation looks like",
        href: "/blog/what-a-good-software-consultation-looks-like",
      },
      { label: "About our team and how we work", href: "/about" },
    ],
    references: [
      {
        label: "GOV.UK Service Manual: agile delivery",
        href: "https://www.gov.uk/service-manual/agile-delivery",
      },
      {
        label: "ITIL service management framework",
        href: "https://www.axelos.com/certifications/itil-service-management",
      },
    ],
  },
  "integrating-with-legacy-apis": {
    links: [
      {
        label: "Custom software development service",
        href: "/services/custom-software-development",
      },
      { label: "Cloud solutions service", href: "/services/cloud-solutions" },
    ],
    references: [
      {
        label: "MDN: using the Fetch API",
        href: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
      },
      {
        label: "RFC 6585: additional HTTP status codes",
        href: "https://datatracker.ietf.org/doc/html/rfc6585",
      },
    ],
  },
  "writing-a-brief-that-gets-built": {
    links: [
      {
        label: "What a good software consultation looks like",
        href: "/blog/what-a-good-software-consultation-looks-like",
      },
      {
        label: "How to choose a development partner",
        href: "/blog/choosing-a-development-partner",
      },
    ],
    references: [
      {
        label: "GOV.UK Service Manual: understanding user needs",
        href: "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs",
      },
      {
        label: "GOV.UK Service Manual: agile delivery",
        href: "https://www.gov.uk/service-manual/agile-delivery",
      },
    ],
  },
};
