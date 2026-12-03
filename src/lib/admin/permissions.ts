/**
 * The permission catalogue. Every guarded API route and every admin screen
 * checks one of these keys, so access can be reasoned about in one place.
 */
export const PERMISSIONS = {
  // Dashboard
  "dashboard.view": {
    module: "dashboard",
    label: "View dashboard",
    description: "See the summary of pages, posts, leads and bookings.",
  },

  // Page builder
  "pages.view": {
    module: "pages",
    label: "View pages",
    description: "Open the page list and the visual builder.",
  },
  "pages.edit": {
    module: "pages",
    label: "Create and edit pages",
    description: "Add pages, edit sections, reorder blocks and change page settings.",
  },
  "pages.publish": {
    module: "pages",
    label: "Publish pages",
    description: "Publish, schedule, unpublish, archive or delete pages.",
  },
  "pages.revisions": {
    module: "pages",
    label: "Restore page versions",
    description: "Restore an earlier saved version of a page.",
  },

  // Services
  "services.view": {
    module: "services",
    label: "View services",
    description: "See the list of services.",
  },
  "services.edit": {
    module: "services",
    label: "Edit services",
    description: "Create, edit and reorder services.",
  },
  "services.publish": {
    module: "services",
    label: "Publish services",
    description: "Publish or unpublish a service page.",
  },

  // Industries
  "industries.view": {
    module: "industries",
    label: "View industries",
    description: "See the list of industry pages.",
  },
  "industries.edit": {
    module: "industries",
    label: "Edit industries",
    description: "Create and edit industry pages.",
  },

  // Blog
  "posts.view": {
    module: "blog",
    label: "View blog posts",
    description: "See the list of articles and their status.",
  },
  "posts.edit": {
    module: "blog",
    label: "Write and edit articles",
    description: "Create, edit and schedule blog articles.",
  },
  "posts.publish": {
    module: "blog",
    label: "Publish articles",
    description: "Publish or unpublish an article.",
  },
  "posts.delete": {
    module: "blog",
    label: "Delete articles",
    description: "Remove an article from the site.",
  },

  // Portfolio
  "portfolio.view": {
    module: "portfolio",
    label: "View portfolio",
    description: "See the list of portfolio projects.",
  },
  "portfolio.edit": {
    module: "portfolio",
    label: "Edit portfolio",
    description: "Create and edit portfolio projects.",
  },
  "portfolio.publish": {
    module: "portfolio",
    label: "Publish portfolio projects",
    description: "Publish or unpublish a project.",
  },

  // Media
  "media.view": {
    module: "media",
    label: "View media library",
    description: "Browse uploaded images and files.",
  },
  "media.edit": {
    module: "media",
    label: "Upload and edit media",
    description: "Upload files, rename them and edit alt text.",
  },
  "media.delete": {
    module: "media",
    label: "Delete media",
    description: "Remove files that are not in use.",
  },

  // SEO
  "seo.view": {
    module: "seo",
    label: "View SEO settings",
    description: "See metadata, redirects and sitemap controls.",
  },
  "seo.edit": {
    module: "seo",
    label: "Edit SEO settings",
    description: "Change page metadata, keywords and robots settings.",
  },
  "seo.redirects": {
    module: "seo",
    label: "Manage redirects",
    description: "Create and remove 301 and 302 redirects.",
  },

  // Leads
  "leads.view": {
    module: "leads",
    label: "View enquiries",
    description: "See enquiries submitted through the website.",
  },
  "leads.edit": {
    module: "leads",
    label: "Manage enquiries",
    description: "Change status, assign owners, add notes and export.",
  },
  "leads.reply": {
    module: "leads",
    label: "Reply to enquiries",
    description: "Send an email reply directly from the dashboard.",
  },

  // Bookings
  "bookings.view": {
    module: "bookings",
    label: "View consultations",
    description: "See consultation requests and the calendar.",
  },
  "bookings.edit": {
    module: "bookings",
    label: "Manage consultations",
    description: "Confirm, reschedule or cancel bookings.",
  },
  "bookings.settings": {
    module: "bookings",
    label: "Change booking availability",
    description: "Set working days, hours, slot duration and blocked dates.",
  },

  // FAQs and testimonials
  "faqs.view": {
    module: "faqs",
    label: "View FAQs",
    description: "See the FAQ library.",
  },
  "faqs.edit": {
    module: "faqs",
    label: "Edit FAQs",
    description: "Add, edit, reorder and assign FAQs.",
  },
  "testimonials.view": {
    module: "testimonials",
    label: "View testimonials",
    description: "See submitted and approved testimonials.",
  },
  "testimonials.edit": {
    module: "testimonials",
    label: "Manage testimonials",
    description: "Add testimonials and control which are approved for publication.",
  },

  // Navigation and settings
  "settings.view": {
    module: "settings",
    label: "View site settings",
    description: "See header, footer and global settings.",
  },
  "settings.edit": {
    module: "settings",
    label: "Edit site settings",
    description: "Change contact details, navigation, brand colours and social links.",
  },
  "settings.security": {
    module: "settings",
    label: "Change security settings",
    description: "Change protected settings such as the admin session policy.",
  },

  // Users and roles
  "users.view": {
    module: "users",
    label: "View users",
    description: "See admin accounts and roles.",
  },
  "users.edit": {
    module: "users",
    label: "Manage users",
    description: "Invite users, assign roles and suspend accounts.",
  },
  "roles.edit": {
    module: "users",
    label: "Manage roles",
    description: "Create roles and set what each role can do.",
  },

  // Backups
  "backups.view": {
    module: "backups",
    label: "View backups",
    description: "See the backup history.",
  },
  "backups.run": {
    module: "backups",
    label: "Create backups",
    description: "Run a manual backup of the site data.",
  },
  "backups.restore": {
    module: "backups",
    label: "Restore backups",
    description: "Restore the site data from a backup file.",
  },

  // Analytics and integrations
  "analytics.view": {
    module: "analytics",
    label: "View analytics",
    description: "See connected provider reports.",
  },
  "integrations.view": {
    module: "integrations",
    label: "View integrations",
    description: "See which providers are connected.",
  },
  "integrations.edit": {
    module: "integrations",
    label: "Manage integrations",
    description: "Enable or disable an integration and set its public identifiers.",
  },
} as const;

export type PermissionKey = keyof typeof PERMISSIONS;

export const ALL_PERMISSION_KEYS = Object.keys(PERMISSIONS) as PermissionKey[];

export const PERMISSION_MODULES = Array.from(
  new Set(Object.values(PERMISSIONS).map((permission) => permission.module)),
);

export type RoleDefinition = {
  key: string;
  name: string;
  description: string;
  isSystem: boolean;
  canManageSecurity: boolean;
  permissions: PermissionKey[];
};

/**
 * Built-in roles. Super Admin holds every permission; the other roles are
 * deliberately narrow so an individual module can be handed to one person.
 */
export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    key: "super_admin",
    name: "Super Admin",
    description:
      "Full control of the site, including users, roles, backups and security settings.",
    isSystem: true,
    canManageSecurity: true,
    permissions: [...ALL_PERMISSION_KEYS],
  },
  {
    key: "administrator",
    name: "Administrator",
    description:
      "Manages all content and day-to-day enquiries, without the ability to change roles or restore backups.",
    isSystem: true,
    canManageSecurity: false,
    permissions: ALL_PERMISSION_KEYS.filter(
      (key) =>
        ![
          "roles.edit",
          "users.edit",
          "backups.restore",
          "settings.security",
        ].includes(key),
    ),
  },
  {
    key: "content_editor",
    name: "Content Editor",
    description:
      "Builds and edits pages, services, portfolio entries and FAQs, but does not publish.",
    isSystem: true,
    canManageSecurity: false,
    permissions: [
      "dashboard.view",
      "pages.view",
      "pages.edit",
      "services.view",
      "services.edit",
      "industries.view",
      "industries.edit",
      "portfolio.view",
      "portfolio.edit",
      "media.view",
      "media.edit",
      "faqs.view",
      "faqs.edit",
      "testimonials.view",
      "seo.view",
      "settings.view",
      "bookings.view",
      "leads.view",
    ],
  },
  {
    key: "blog_author",
    name: "Blog Author",
    description: "Writes and edits blog articles. Cannot publish or delete them.",
    isSystem: true,
    canManageSecurity: false,
    permissions: [
      "dashboard.view",
      "posts.view",
      "posts.edit",
      "media.view",
      "media.edit",
      "faqs.view",
    ],
  },
  {
    key: "seo_manager",
    name: "SEO Manager",
    description:
      "Controls metadata, redirects, structured data and the settings that affect search listings.",
    isSystem: true,
    canManageSecurity: false,
    permissions: [
      "dashboard.view",
      "seo.view",
      "seo.edit",
      "seo.redirects",
      "pages.view",
      "posts.view",
      "posts.edit",
      "services.view",
      "portfolio.view",
      "settings.view",
      "media.view",
      "media.edit",
    ],
  },
  {
    key: "enquiry_manager",
    name: "Enquiry Manager",
    description:
      "Handles incoming enquiries and consultation requests from the website.",
    isSystem: true,
    canManageSecurity: false,
    permissions: [
      "dashboard.view",
      "leads.view",
      "leads.edit",
      "leads.reply",
      "bookings.view",
      "bookings.edit",
      "services.view",
      "settings.view",
    ],
  },
];
