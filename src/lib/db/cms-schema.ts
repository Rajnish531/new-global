import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/* ------------------------------------------------------------------ *
 * Admin identity, roles and permissions
 * ------------------------------------------------------------------ */

export const enquiries = pgTable(
  "enquiries",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    company: varchar("company", { length: 200 }),
    country: varchar("country", { length: 120 }),
    phone: varchar("phone", { length: 60 }),
    service: varchar("service", { length: 160 }).notNull(),
    budget: varchar("budget", { length: 120 }),
    timeline: varchar("timeline", { length: 120 }),
    description: text("description").notNull(),
    preferredContact: varchar("preferred_contact", { length: 40 }),
    status: varchar("status", { length: 24 }).notNull().default("new"),
    /** The admin user responsible for following this enquiry up. */
    assignedTo: integer("assigned_to").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    /** Optional reminder date for the next follow-up. */
    followUpAt: timestamp("follow_up_at", { withTimezone: true }),
    emailDelivered: boolean("email_delivered").notNull().default(false),
    emailError: text("email_error"),
    sourceIp: varchar("source_ip", { length: 64 }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("enquiries_created_at_idx").on(table.createdAt),
    index("enquiries_status_idx").on(table.status),
  ]
);

export const enquiryAttachments = pgTable("enquiry_attachments", {
  id: serial("id").primaryKey(),
  enquiryId: integer("enquiry_id")
    .notNull()
    .references(() => enquiries.id, { onDelete: "cascade" }),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  contentType: varchar("content_type", { length: 160 }).notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  /** Base64 payload. Kept server-side only; never rendered directly. */
  data: text("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const consultations = pgTable(
  "consultations",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    company: varchar("company", { length: 200 }),
    country: varchar("country", { length: 120 }),
    service: varchar("service", { length: 160 }).notNull(),
    preferredDate: varchar("preferred_date", { length: 40 }).notNull(),
    preferredTime: varchar("preferred_time", { length: 40 }).notNull(),
    /** Exact slot start instant (UTC). The unique index below prevents double booking. */
    slotStart: timestamp("slot_start", { withTimezone: true }).notNull(),
    timezone: varchar("timezone", { length: 80 }).notNull().default("IST (UTC+5:30)"),
    notes: text("notes"),
    status: varchar("status", { length: 24 }).notNull().default("requested"),
    emailDelivered: boolean("email_delivered").notNull().default(false),
    emailError: text("email_error"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("consultations_created_at_idx").on(table.createdAt),
    index("consultations_status_idx").on(table.status),
  ]
);


export const adminRoles = pgTable(
  "admin_roles",
  {
    id: serial("id").primaryKey(),
    key: varchar("key", { length: 64 }).notNull().unique(),
    name: varchar("name", { length: 120 }).notNull(),
    description: text("description"),
    /** System roles cannot be deleted. */
    isSystem: boolean("is_system").notNull().default(false),
    /** Only the Super Admin role may hold this flag. */
    canManageSecurity: boolean("can_manage_security").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("admin_roles_key_idx").on(table.key)],
);

export const adminPermissions = pgTable(
  "admin_permissions",
  {
    id: serial("id").primaryKey(),
    key: varchar("key", { length: 120 }).notNull().unique(),
    module: varchar("module", { length: 64 }).notNull(),
    label: varchar("label", { length: 160 }).notNull(),
    description: text("description"),
  },
  (table) => [index("admin_permissions_module_idx").on(table.module)],
);

export const adminRolePermissions = pgTable(
  "admin_role_permissions",
  {
    roleId: integer("role_id")
      .notNull()
      .references(() => adminRoles.id, { onDelete: "cascade" }),
    permissionId: integer("permission_id")
      .notNull()
      .references(() => adminPermissions.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.roleId, table.permissionId] })],
);

export const adminUsers = pgTable(
  "admin_users",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 320 }).notNull().unique(),
    name: varchar("name", { length: 160 }).notNull(),
    passwordHash: text("password_hash").notNull(),
    roleId: integer("role_id")
      .notNull()
      .references(() => adminRoles.id),
    status: varchar("status", { length: 24 }).notNull().default("pending"),
    emailVerified: boolean("email_verified").notNull().default(false),
    emailVerifyToken: text("email_verify_token"),
    emailVerifyExpiresAt: timestamp("email_verify_expires_at", { withTimezone: true }),
    twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
    twoFactorSecret: text("two_factor_secret"),
    twoFactorPendingSecret: text("two_factor_pending_secret"),
    resetToken: text("reset_token"),
    resetExpiresAt: timestamp("reset_expires_at", { withTimezone: true }),
    failedLoginCount: integer("failed_login_count").notNull().default(0),
    lockedUntil: timestamp("locked_until", { withTimezone: true }),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    lastLoginIp: varchar("last_login_ip", { length: 64 }),
    mustChangePassword: boolean("must_change_password").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("admin_users_role_idx").on(table.roleId),
    index("admin_users_status_idx").on(table.status),
  ],
);

export const adminSessions = pgTable(
  "admin_sessions",
  {
    /**
     * The hashed session token. The hash is "s_" followed by 64 hex
     * characters, so the column has to hold 66 characters.
     */
    id: varchar("id", { length: 128 }).primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    ip: varchar("ip", { length: 64 }),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    lastSeenAt: timestamp("last_seen_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
  },
  (table) => [index("admin_sessions_user_idx").on(table.userId)],
);

export const adminLoginEvents = pgTable(
  "admin_login_events",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    email: varchar("email", { length: 320 }),
    event: varchar("event", { length: 32 }).notNull(),
    ip: varchar("ip", { length: 64 }),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("admin_login_events_created_idx").on(table.createdAt)],
);

export const activityLogs = pgTable(
  "activity_logs",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    userEmail: varchar("user_email", { length: 320 }),
    action: varchar("action", { length: 80 }).notNull(),
    module: varchar("module", { length: 64 }),
    entity: varchar("entity", { length: 80 }),
    entityId: varchar("entity_id", { length: 80 }),
    detail: text("detail"),
    ip: varchar("ip", { length: 64 }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("activity_logs_created_idx").on(table.createdAt),
    index("activity_logs_module_idx").on(table.module),
  ],
);

/* ------------------------------------------------------------------ *
 * Pages, sections and revisions
 * ------------------------------------------------------------------ */

export const pages = pgTable(
  "pages",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 160 }).notNull().unique(),
    title: varchar("title", { length: 200 }).notNull(),
    pageType: varchar("page_type", { length: 40 }).notNull().default("custom"),
    status: varchar("status", { length: 24 }).notNull().default("draft"),
    isSystem: boolean("is_system").notNull().default(false),
    template: varchar("template", { length: 64 }).notNull().default("default"),
    displayOrder: integer("display_order").notNull().default(0),
    seoTitle: varchar("seo_title", { length: 200 }),
    seoDescription: text("seo_description"),
    focusKeyword: varchar("focus_keyword", { length: 120 }),
    ogImage: text("og_image"),
    canonicalUrl: text("canonical_url"),
    noindex: boolean("noindex").notNull().default(false),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
    createdBy: integer("created_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    updatedBy: integer("updated_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("pages_status_idx").on(table.status),
    index("pages_type_idx").on(table.pageType),
  ],
);

export const pageSections = pgTable(
  "page_sections",
  {
    id: serial("id").primaryKey(),
    pageId: integer("page_id")
      .notNull()
      .references(() => pages.id, { onDelete: "cascade" }),
    blockType: varchar("block_type", { length: 48 }).notNull(),
    title: varchar("title", { length: 240 }),
    subtitle: text("subtitle"),
    /** Block specific props (items, images, links...). */
    content: jsonb("content").$type<Record<string, unknown>>().notNull().default({}),
    /** Approved layout / background variants. No raw CSS or scripts. */
    settings: jsonb("settings").$type<Record<string, unknown>>().notNull().default({}),
    isVisible: boolean("is_visible").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("page_sections_page_idx").on(table.pageId),
    index("page_sections_order_idx").on(table.sortOrder),
  ],
);

export const pageRevisions = pgTable(
  "page_revisions",
  {
    id: serial("id").primaryKey(),
    pageId: integer("page_id")
      .notNull()
      .references(() => pages.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    label: varchar("label", { length: 160 }),
    snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull(),
    createdBy: integer("created_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdByEmail: varchar("created_by_email", { length: 320 }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("page_revisions_page_idx").on(table.pageId)],
);

/* ------------------------------------------------------------------ *
 * Content collections
 * ------------------------------------------------------------------ */

export const cmsServices = pgTable(
  "services",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 160 }).notNull().unique(),
    name: varchar("name", { length: 200 }).notNull(),
    navLabel: varchar("nav_label", { length: 200 }),
    short: text("short"),
    tagline: varchar("tagline", { length: 240 }),
    heroTitle: varchar("hero_title", { length: 240 }),
    heroIntro: text("hero_intro"),
    image: text("image"),
    imageAlt: text("image_alt"),
    accent: varchar("accent", { length: 24 }).default("blue"),
    content: jsonb("content")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    seoTitle: varchar("seo_title", { length: 200 }),
    seoDescription: text("seo_description"),
    focusKeyword: varchar("focus_keyword", { length: 120 }),
    status: varchar("status", { length: 24 }).notNull().default("published"),
    displayOrder: integer("display_order").notNull().default(0),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("cms_services_order_idx").on(table.displayOrder)],
);

export const cmsIndustries = pgTable(
  "industries",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 160 }).notNull().unique(),
    name: varchar("name", { length: 200 }).notNull(),
    sector: varchar("sector", { length: 200 }),
    summary: text("summary"),
    heroTitle: varchar("hero_title", { length: 240 }),
    heroIntro: text("hero_intro"),
    image: text("image"),
    imageAlt: text("image_alt"),
    accent: varchar("accent", { length: 24 }).default("blue"),
    content: jsonb("content")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    seoTitle: varchar("seo_title", { length: 200 }),
    seoDescription: text("seo_description"),
    focusKeyword: varchar("focus_keyword", { length: 120 }),
    status: varchar("status", { length: 24 }).notNull().default("published"),
    displayOrder: integer("display_order").notNull().default(0),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("cms_industries_order_idx").on(table.displayOrder)],
);

export const portfolioProjects = pgTable(
  "portfolio_projects",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 160 }).notNull().unique(),
    name: varchar("name", { length: 200 }).notNull(),
    kind: varchar("kind", { length: 24 }).notNull().default("concept"),
    kindLabel: varchar("kind_label", { length: 80 }),
    kindNote: text("kind_note"),
    sector: varchar("sector", { length: 160 }),
    accent: varchar("accent", { length: 24 }).default("blue"),
    summary: text("summary"),
    image: text("image"),
    imageAlt: text("image_alt"),
    challenge: text("challenge"),
    solution: text("solution"),
    content: jsonb("content")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    outcome: text("outcome"),
    outcomeNote: text("outcome_note"),
    projectUrl: text("project_url"),
    seoTitle: varchar("seo_title", { length: 200 }),
    seoDescription: text("seo_description"),
    focusKeyword: varchar("focus_keyword", { length: 120 }),
    status: varchar("status", { length: 24 }).notNull().default("published"),
    featured: boolean("featured").notNull().default(false),
    displayOrder: integer("display_order").notNull().default(0),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("portfolio_projects_kind_idx").on(table.kind),
    index("portfolio_projects_order_idx").on(table.displayOrder),
  ],
);

export const blogCategories = pgTable(
  "blog_categories",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    name: varchar("name", { length: 120 }).notNull(),
    description: text("description"),
    displayOrder: integer("display_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("blog_categories_order_idx").on(table.displayOrder)],
);

export const blogAuthors = pgTable(
  "blog_authors",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    name: varchar("name", { length: 160 }).notNull(),
    role: varchar("role", { length: 160 }),
    bio: text("bio"),
    email: varchar("email", { length: 320 }),
    image: text("image"),
    displayOrder: integer("display_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("blog_authors_order_idx").on(table.displayOrder)],
);

export const blogPosts = pgTable(
  "blog_posts",
  {
    id: serial("id").primaryKey(),
    slug: varchar("slug", { length: 180 }).notNull().unique(),
    title: varchar("title", { length: 240 }).notNull(),
    excerpt: text("excerpt"),
    categorySlug: varchar("category_slug", { length: 120 }),
    authorSlug: varchar("author_slug", { length: 120 }),
    tags: jsonb("tags").$type<string[]>().notNull().default([]),
    image: text("image"),
    imageAlt: text("image_alt"),
    featured: boolean("featured").notNull().default(false),
    readingTime: varchar("reading_time", { length: 40 }),
    body: jsonb("body")
      .$type<{ heading: string; paragraphs: string[]; links?: unknown[] }[]>()
      .notNull()
      .default([]),
    references: jsonb("references")
      .$type<{ label: string; href: string; external?: boolean }[]>()
      .notNull()
      .default([]),
    /** Remaining structured fields such as the author card and section links. */
    content: jsonb("content")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    seoTitle: varchar("seo_title", { length: 200 }),
    seoDescription: text("seo_description"),
    focusKeyword: varchar("focus_keyword", { length: 120 }),
    ogImage: text("og_image"),
    noindex: boolean("noindex").notNull().default(false),
    status: varchar("status", { length: 24 }).notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
    createdBy: integer("created_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    updatedBy: integer("updated_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("blog_posts_status_idx").on(table.status),
    index("blog_posts_category_idx").on(table.categorySlug),
    index("blog_posts_published_idx").on(table.publishedAt),
  ],
);

/* ------------------------------------------------------------------ *
 * Media library
 * ------------------------------------------------------------------ */

export const mediaLibrary = pgTable(
  "media_library",
  {
    id: serial("id").primaryKey(),
    fileName: varchar("file_name", { length: 255 }).notNull(),
    originalName: varchar("original_name", { length: 255 }),
    mimeType: varchar("mime_type", { length: 160 }).notNull(),
    sizeBytes: integer("size_bytes").notNull().default(0),
    width: integer("width"),
    height: integer("height"),
    /** Public URL path. */
    url: text("url").notNull(),
    /** Storage key relative to the uploads root (outside the public dir). */
    storageKey: text("storage_key").notNull(),
    altText: text("alt_text"),
    folder: varchar("folder", { length: 120 }).default("general"),
    convertedToWebp: boolean("converted_to_webp").notNull().default(false),
    originalSizeBytes: integer("original_size_bytes"),
    uploadedBy: integer("uploaded_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("media_library_folder_idx").on(table.folder),
    index("media_library_created_idx").on(table.createdAt),
  ],
);

export const mediaUsage = pgTable(
  "media_usage",
  {
    id: serial("id").primaryKey(),
    mediaId: integer("media_id")
      .notNull()
      .references(() => mediaLibrary.id, { onDelete: "cascade" }),
    entityType: varchar("entity_type", { length: 40 }).notNull(),
    entityId: integer("entity_id"),
    field: varchar("field", { length: 60 }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("media_usage_media_idx").on(table.mediaId)],
);

/* ------------------------------------------------------------------ *
 * FAQs and testimonials
 * ------------------------------------------------------------------ */

export const cmsFaqs = pgTable(
  "faqs",
  {
    id: serial("id").primaryKey(),
    question: text("question").notNull(),
    answer: text("answer").notNull(),
    category: varchar("category", { length: 120 }).default("general"),
    /** Slug of the page the FAQ is displayed on. */
    pageSlug: varchar("page_slug", { length: 160 }).default("/"),
    displayOrder: integer("display_order").notNull().default(0),
    status: varchar("status", { length: 24 }).notNull().default("published"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("cms_faqs_page_idx").on(table.pageSlug),
    index("cms_faqs_order_idx").on(table.displayOrder),
  ],
);

export const cmsTestimonials = pgTable(
  "testimonials",
  {
    id: serial("id").primaryKey(),
    quote: text("quote").notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    role: varchar("role", { length: 160 }),
    company: varchar("company", { length: 160 }),
    country: varchar("country", { length: 120 }),
    service: varchar("service", { length: 160 }),
    image: text("image"),
    /** Only approved testimonials are published publicly. */
    approved: boolean("approved").notNull().default(false),
    status: varchar("status", { length: 24 }).notNull().default("draft"),
    displayOrder: integer("display_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("cms_testimonials_order_idx").on(table.displayOrder)],
);

/* ------------------------------------------------------------------ *
 * Navigation and global settings
 * ------------------------------------------------------------------ */

export const navigationMenus = pgTable(
  "navigation_menus",
  {
    id: serial("id").primaryKey(),
    /** "header" | "footer" */
    location: varchar("location", { length: 24 }).notNull().default("header"),
    /** Footer column title. */
    groupTitle: varchar("group_title", { length: 120 }),
    label: varchar("label", { length: 160 }).notNull(),
    href: text("href").notNull(),
    description: text("description"),
    parentId: integer("parent_id"),
    target: varchar("target", { length: 16 }).notNull().default("_self"),
    isVisible: boolean("is_visible").notNull().default(true),
    displayOrder: integer("display_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("navigation_menus_location_idx").on(table.location),
    index("navigation_menus_parent_idx").on(table.parentId),
  ],
);

export const siteSettings = pgTable("site_settings", {
  key: varchar("key", { length: 120 }).primaryKey(),
  value: jsonb("value").$type<unknown>().notNull(),
  group: varchar("group", { length: 60 }).notNull().default("general"),
  label: varchar("label", { length: 160 }).notNull(),
  type: varchar("type", { length: 24 }).notNull().default("text"),
  updatedBy: integer("updated_by").references(() => adminUsers.id, {
    onDelete: "set null",
  }),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const seoMetadata = pgTable(
  "seo_metadata",
  {
    id: serial("id").primaryKey(),
    entityType: varchar("entity_type", { length: 40 }).notNull(),
    entityId: integer("entity_id"),
    slug: varchar("slug", { length: 200 }),
    seoTitle: varchar("seo_title", { length: 200 }),
    metaDescription: text("meta_description"),
    focusKeyword: varchar("focus_keyword", { length: 120 }),
    canonicalUrl: text("canonical_url"),
    ogTitle: varchar("og_title", { length: 200 }),
    ogDescription: text("og_description"),
    ogImage: text("og_image"),
    noindex: boolean("noindex").notNull().default(false),
    schemaType: varchar("schema_type", { length: 60 }),
    schemaJson: jsonb("schema_json").$type<Record<string, unknown>>(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("seo_metadata_entity_idx").on(table.entityType, table.entityId),
  ],
);

export const redirects = pgTable(
  "redirects",
  {
    id: serial("id").primaryKey(),
    fromPath: varchar("from_path", { length: 300 }).notNull(),
    toPath: text("to_path").notNull(),
    statusCode: integer("status_code").notNull().default(301),
    isActive: boolean("is_active").notNull().default(true),
    hits: integer("hits").notNull().default(0),
    createdBy: integer("created_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("redirects_from_path_unique").on(table.fromPath),
    index("redirects_active_idx").on(table.isActive),
  ],
);

/* ------------------------------------------------------------------ *
 * Leads, notes and bookings
 * ------------------------------------------------------------------ */

export const enquiryNotes = pgTable(
  "enquiry_notes",
  {
    id: serial("id").primaryKey(),
    enquiryId: integer("enquiry_id")
      .notNull()
      .references(() => enquiries.id, { onDelete: "cascade" }),
    note: text("note").notNull(),
    createdBy: integer("created_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdByEmail: varchar("created_by_email", { length: 320 }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("enquiry_notes_enquiry_idx").on(table.enquiryId)],
);

export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    company: varchar("company", { length: 200 }),
    country: varchar("country", { length: 120 }),
    phone: varchar("phone", { length: 60 }),
    service: varchar("service", { length: 160 }).notNull(),
    slotStart: timestamp("slot_start", { withTimezone: true }).notNull(),
    timezone: varchar("timezone", { length: 80 }).notNull().default("IST (UTC+5:30)"),
    durationMinutes: integer("duration_minutes").notNull().default(30),
    notes: text("notes"),
    status: varchar("status", { length: 24 }).notNull().default("requested"),
    assignedTo: integer("assigned_to").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    emailDelivered: boolean("email_delivered").notNull().default(false),
    emailError: text("email_error"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("bookings_slot_idx").on(table.slotStart),
    index("bookings_status_idx").on(table.status),
    // A slot can only be taken once. Cancelled slots are excluded so the same
    // time can be offered again after a cancellation.
    uniqueIndex("bookings_slot_unique")
      .on(table.slotStart)
      .where(sql`status in ('requested', 'confirmed')`),
  ],
);

/* ------------------------------------------------------------------ *
 * Backups and integrations
 * ------------------------------------------------------------------ */

export const backupRecords = pgTable(
  "backup_records",
  {
    id: serial("id").primaryKey(),
    fileName: varchar("file_name", { length: 255 }).notNull(),
    /** Location outside the public directory. */
    storagePath: text("storage_path").notNull(),
    sizeBytes: integer("size_bytes").notNull().default(0),
    kind: varchar("kind", { length: 24 }).notNull().default("manual"),
    status: varchar("status", { length: 24 }).notNull().default("running"),
    tables: jsonb("tables").$type<string[]>().notNull().default([]),
    note: text("note"),
    error: text("error"),
    createdBy: integer("created_by").references(() => adminUsers.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (table) => [index("backup_records_created_idx").on(table.createdAt)],
);

export const integrations = pgTable(
  "integrations",
  {
    id: serial("id").primaryKey(),
    key: varchar("key", { length: 80 }).notNull().unique(),
    name: varchar("name", { length: 120 }).notNull(),
    provider: varchar("provider", { length: 80 }).notNull(),
    description: text("description"),
    isEnabled: boolean("is_enabled").notNull().default(false),
    /** Non-secret configuration (measurement ids, public endpoints). */
    config: jsonb("config").$type<Record<string, unknown>>().notNull().default({}),
    /**
     * Name of the environment variable that holds the secret.
     * The value is never stored in, or read by, the browser.
     */
    secretEnvName: varchar("secret_env_name", { length: 120 }),
    status: varchar("status", { length: 24 }).notNull().default("not_connected"),
    lastCheckedAt: timestamp("last_checked_at", { withTimezone: true }),
    lastError: text("last_error"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("integrations_key_idx").on(table.key)],
);

export const enquiriesRelations = relations(enquiries, ({ many }) => ({
  attachments: many(enquiryAttachments),
  notes: many(enquiryNotes),
}));

export const attachmentsRelations = relations(enquiryAttachments, ({ one }) => ({
  enquiry: one(enquiries, {
    fields: [enquiryAttachments.enquiryId],
    references: [enquiries.id],
  }),
}));

export const enquiryNotesRelations = relations(enquiryNotes, ({ one }) => ({
  enquiry: one(enquiries, {
    fields: [enquiryNotes.enquiryId],
    references: [enquiries.id],
  }),
}));



/* ------------------------------------------------------------------ *
 * Relations
 * ------------------------------------------------------------------ */

export const pagesRelations = relations(pages, ({ many }) => ({
  sections: many(pageSections),
  revisions: many(pageRevisions),
}));

export const pageSectionsRelations = relations(pageSections, ({ one }) => ({
  page: one(pages, { fields: [pageSections.pageId], references: [pages.id] }),
}));

export const pageRevisionsRelations = relations(pageRevisions, ({ one }) => ({
  page: one(pages, { fields: [pageRevisions.pageId], references: [pages.id] }),
}));

export const adminUsersRelations = relations(adminUsers, ({ one, many }) => ({
  role: one(adminRoles, {
    fields: [adminUsers.roleId],
    references: [adminRoles.id],
  }),
  sessions: many(adminSessions),
}));

export const adminRolesRelations = relations(adminRoles, ({ many }) => ({
  users: many(adminUsers),
  permissions: many(adminRolePermissions),
}));

export const adminRolePermissionsRelations = relations(
  adminRolePermissions,
  ({ one }) => ({
    role: one(adminRoles, {
      fields: [adminRolePermissions.roleId],
      references: [adminRoles.id],
    }),
    permission: one(adminPermissions, {
      fields: [adminRolePermissions.permissionId],
      references: [adminPermissions.id],
    }),
  }),
);

export const mediaLibraryRelations = relations(mediaLibrary, ({ many }) => ({
  usage: many(mediaUsage),
}));

export const mediaUsageRelations = relations(mediaUsage, ({ one }) => ({
  media: one(mediaLibrary, {
    fields: [mediaUsage.mediaId],
    references: [mediaLibrary.id],
  }),
}));

export const blogPostsRelations = relations(blogPosts, ({ one }) => ({
  category: one(blogCategories, {
    fields: [blogPosts.categorySlug],
    references: [blogCategories.slug],
  }),
}));

export type AdminRole = typeof adminRoles.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
export type AdminSession = typeof adminSessions.$inferSelect;
export type ActivityLog = typeof activityLogs.$inferSelect;
export type Page = typeof pages.$inferSelect;
export type PageSection = typeof pageSections.$inferSelect;
export type PageRevision = typeof pageRevisions.$inferSelect;
export type CmsService = typeof cmsServices.$inferSelect;
export type CmsIndustry = typeof cmsIndustries.$inferSelect;
export type PortfolioProject = typeof portfolioProjects.$inferSelect;
export type BlogPostRow = typeof blogPosts.$inferSelect;
export type BlogCategory = typeof blogCategories.$inferSelect;
export type BlogAuthor = typeof blogAuthors.$inferSelect;
export type MediaItem = typeof mediaLibrary.$inferSelect;
export type CmsFaq = typeof cmsFaqs.$inferSelect;
export type CmsTestimonial = typeof cmsTestimonials.$inferSelect;
export type NavigationMenuItem = typeof navigationMenus.$inferSelect;
export type SiteSettingRow = typeof siteSettings.$inferSelect;
export type SeoMetadataRow = typeof seoMetadata.$inferSelect;
export type RedirectRow = typeof redirects.$inferSelect;
export type EnquiryNote = typeof enquiryNotes.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type BackupRecord = typeof backupRecords.$inferSelect;
export type IntegrationRow = typeof integrations.$inferSelect;
