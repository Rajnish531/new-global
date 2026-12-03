import type { PermissionKey } from "@/lib/admin/permissions";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  FileQuestion,
  Gauge,
  Image as ImageIcon,
  LayoutTemplate,
  Link2,
  Mail,
  Plug,
  Quote,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export type AdminNavItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  /** The permission needed to see this screen. */
  permission: PermissionKey;
  /** Short help shown in the help panel for this module. */
  help: string;
  /** Extra words the menu search should match. */
  keywords?: string[];
};

export type AdminNavGroup = {
  label: string;
  items: AdminNavItem[];
};

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        href: "/admin",
        label: "Dashboard",
        description: "What is happening on the site right now.",
        icon: Gauge,
        permission: "dashboard.view",
        help:
          "Every number here comes straight from the database. If a figure looks wrong, check the related module — the dashboard never shows invented figures.",
        keywords: ["home", "overview", "summary", "counts"],
      },
    ],
  },
  {
    label: "Content",
    items: [
      {
        href: "/admin/pages",
        label: "Pages",
        description: "Build and publish pages with the visual builder.",
        icon: LayoutTemplate,
        permission: "pages.view",
        help:
          "Each page is a list of blocks. Drag to reorder, hide a block to take it off the page, and publish when you are ready. Drafts stay private until you publish them.",
        keywords: ["page builder", "sections", "blocks", "layout", "draft"],
      },
      {
        href: "/admin/services",
        label: "Services",
        description: "The ten services you offer.",
        icon: Briefcase,
        permission: "services.view",
        help:
          "Service pages appear in the main navigation and on the services page. Changing a service here changes it everywhere on the site.",
        keywords: ["offerings", "erp", "crm", "web"],
      },
      {
        href: "/admin/industries",
        label: "Industries",
        description: "The sectors you work in.",
        icon: LayoutTemplate,
        permission: "industries.view",
        help:
          "Industry pages explain how you work in a particular sector. They appear on the industries page and in the footer.",
        keywords: ["sectors", "verticals", "hospitality", "retail"],
      },
      {
        href: "/admin/blog",
        label: "Blog",
        description: "Write, schedule and publish articles.",
        icon: BookOpen,
        permission: "posts.view",
        help:
          "Articles can be written in draft and published later, or scheduled for a date and time. Only published articles appear on the public blog.",
        keywords: ["articles", "posts", "writing", "editorial"],
      },
      {
        href: "/admin/portfolio",
        label: "Portfolio",
        description: "Client work, internal products and concepts.",
        icon: Save,
        permission: "portfolio.view",
        help:
          "Every project is labelled as client work, an internal product or a concept demonstration. Keep that label accurate — it is a promise to your visitors.",
        keywords: ["projects", "case studies", "work", "clients"],
      },
      {
        href: "/admin/faqs",
        label: "Questions & testimonials",
        description: "The questions you answer and the quotes you publish.",
        icon: FileQuestion,
        permission: "faqs.view",
        help:
          "Testimonials are only shown on the site once you mark them approved. Publish a quote only when the client has given written permission.",
        keywords: ["faq", "questions", "testimonials", "reviews", "quotes"],
      },
      {
        href: "/admin/media",
        label: "Media",
        description: "Images and files used across the site.",
        icon: ImageIcon,
        permission: "media.view",
        help:
          "Uploads are compressed and can be converted to WebP automatically. A file that is used somewhere on the site cannot be deleted until you remove it from that page.",
        keywords: ["images", "uploads", "pictures", "files", "webp"],
      },
    ],
  },
  {
    label: "Enquiries",
    items: [
      {
        href: "/admin/leads",
        label: "Leads",
        description: "Every enquiry submitted through the website.",
        icon: Mail,
        permission: "leads.view",
        help:
          "Move a lead through New, Contacted, Qualified, Proposal Sent, Won or Lost as the conversation progresses. Notes are visible to your team only.",
        keywords: ["enquiries", "inbox", "contacts", "pipeline", "crm"],
      },
      {
        href: "/admin/bookings",
        label: "Consultations",
        description: "Booked discovery calls and the availability calendar.",
        icon: Calendar,
        permission: "bookings.view",
        help:
          "Confirm a request, move it to another slot, or cancel it. A slot cannot be double booked, so a request is always attached to one exact time.",
        keywords: ["appointments", "calendar", "calls", "availability", "slots"],
      },
    ],
  },
  {
    label: "Settings",
    items: [
      {
        href: "/admin/navigation",
        label: "Navigation",
        description: "The header menu, dropdowns and the footer.",
        icon: Link2,
        permission: "settings.view",
        help:
          "Header and footer links are edited here. Drag to reorder, and hide a link to take it off the site without deleting it.",
        keywords: ["menu", "header", "footer", "links", "dropdown"],
      },
      {
        href: "/admin/settings",
        label: "Site settings",
        description: "Contact details, social links and brand colours.",
        icon: Settings,
        permission: "settings.view",
        help:
          "These values are used across the whole site — the phone number in the footer, the email in the contact form and the social links.",
        keywords: ["contact", "phone", "email", "whatsapp", "social", "brand"],
      },
      {
        href: "/admin/seo",
        label: "SEO",
        description: "Search listings, redirects and structured data.",
        icon: Search,
        permission: "seo.view",
        help:
          "Metadata controls how your page appears in search results. Redirects keep old links working. The preview shows the listing before you publish it.",
        keywords: ["metadata", "sitemap", "robots", "redirects", "schema"],
      },
      {
        href: "/admin/integrations",
        label: "Integrations",
        description: "Analytics, email and other connected services.",
        icon: Plug,
        permission: "integrations.view",
        help:
          "Only services with an account can be connected. Where a service is not connected, this page says so rather than showing made-up numbers.",
        keywords: ["google analytics", "resend", "tag manager", "connect"],
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        href: "/admin/users",
        label: "Users & roles",
        description: "Who can sign in and what they may do.",
        icon: Users,
        permission: "users.view",
        help:
          "Give each person their own account and role. A role decides exactly which parts of the dashboard they can open and change.",
        keywords: ["accounts", "permissions", "roles", "team", "access"],
      },
      {
        href: "/admin/activity",
        label: "Activity log",
        description: "A record of who changed what, and when.",
        icon: Activity,
        permission: "dashboard.view",
        help:
          "Every important change is recorded here with the person, the time and what they did. Useful when you want to know who changed a page.",
        keywords: ["history", "audit", "log", "changes"],
      },
      {
        href: "/admin/backups",
        label: "Backups",
        description: "Take and restore a copy of your site data.",
        icon: ShieldCheck,
        permission: "backups.view",
        help:
          "A backup is a copy of your content and settings stored safely outside the public site. Restoring replaces your current data, so it asks for confirmation first.",
        keywords: ["restore", "export", "copy", "safety", "recovery"],
      },
      {
        href: "/admin/analytics",
        label: "Reports",
        description: "Traffic and enquiry figures from connected providers.",
        icon: BarChart3,
        permission: "analytics.view",
        help:
          "Reports are read from a connected provider. When nothing is connected, this screen explains how to connect a provider instead of showing sample numbers.",
        keywords: ["statistics", "traffic", "visitors", "reports"],
      },
    ],
  },
];
