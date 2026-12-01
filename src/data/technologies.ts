export type TechGroup = {
  title: string;
  description: string;
  items: { name: string; role: string }[];
};

export const techGroups: TechGroup[] = [
  {
    title: "Frontend",
    description:
      "Interfaces built for speed, accessibility and maintainability across every screen size.",
    items: [
      { name: "React", role: "Component architecture" },
      { name: "Next.js", role: "Full-stack rendering" },
      { name: "TypeScript", role: "Typed, safer delivery" },
      { name: "Tailwind CSS", role: "Design systems" },
      { name: "HTML5 & CSS3", role: "Standards-first markup" },
      { name: "Web Components", role: "Embeddable widgets" },
    ],
  },
  {
    title: "Backend",
    description:
      "Server-side engineering for business logic, integrations and dependable APIs.",
    items: [
      { name: "Node.js", role: "Runtime & services" },
      { name: "NestJS", role: "Structured APIs" },
      { name: "Express", role: "Lightweight services" },
      { name: "Python", role: "Automation & data" },
      { name: "PHP", role: "Legacy integration" },
      { name: "Java / Kotlin", role: "Enterprise systems" },
    ],
  },
  {
    title: "Data",
    description:
      "Relational integrity, caching and reporting layers that keep records trustworthy.",
    items: [
      { name: "PostgreSQL", role: "Primary datastore" },
      { name: "MongoDB", role: "Document data" },
      { name: "MySQL", role: "Compatibility" },
      { name: "Redis", role: "Caching & queues" },
      { name: "Prisma", role: "Data access" },
      { name: "Power BI / Looker", role: "Reporting" },
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Infrastructure, deployment and reliability engineering that keep releases uneventful.",
    items: [
      { name: "AWS", role: "Cloud platform" },
      { name: "Azure", role: "Cloud platform" },
      { name: "Google Cloud", role: "Cloud platform" },
      { name: "Docker", role: "Containerisation" },
      { name: "Kubernetes", role: "Orchestration" },
      { name: "GitHub Actions", role: "CI/CD" },
      { name: "Terraform", role: "Infrastructure as code" },
      { name: "Nginx", role: "Edge & routing" },
    ],
  },
  {
    title: "Quality & Security",
    description:
      "Testing, monitoring and hardening applied throughout delivery rather than at the end.",
    items: [
      { name: "Playwright", role: "End-to-end testing" },
      { name: "Jest & Vitest", role: "Unit testing" },
      { name: "ESLint & Prettier", role: "Code standards" },
      { name: "Snyk", role: "Dependency scanning" },
      { name: "OWASP", role: "Security practice" },
      { name: "Sentry", role: "Error monitoring" },
    ],
  },
  {
    title: "Mobile & Platforms",
    description:
      "Native and cross-platform clients for teams that work away from a desk.",
    items: [
      { name: "React Native", role: "Cross-platform apps" },
      { name: "Flutter", role: "Cross-platform apps" },
      { name: "Swift", role: "iOS" },
      { name: "Kotlin", role: "Android" },
      { name: "Expo", role: "Rapid mobile delivery" },
    ],
  },
];

export const engagementModels = [
  {
    title: "Fixed Scope",
    description:
      "A defined deliverable, a fixed price and a fixed date — the right model when requirements are genuinely stable.",
    points: [
      "Clear deliverables agreed before work starts",
      "Fixed commercial commitment",
      "Formal change control for anything new",
      "Best for websites, storefronts and defined modules",
    ],
  },
  {
    title: "Time & Materials",
    description:
      "A dedicated team working against an agreed monthly budget, with priorities reviewed continuously.",
    points: [
      "Priorities re-ranked every cycle",
      "Visible effort and cost throughout",
      "Scales up or down with demand",
      "Best for evolving products and long roadmaps",
    ],
  },
  {
    title: "Managed Retainer",
    description:
      "An ongoing engineering and support commitment for clients who need continuous capacity.",
    points: [
      "Reserved capacity every month",
      "Named engineers and engineers on rotation",
      "Roadmap, support and improvements combined",
      "Best for platform ownership and growth programmes",
    ],
  },
];
