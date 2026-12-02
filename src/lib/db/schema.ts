import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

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

export const enquiriesRelations = relations(enquiries, ({ many }) => ({
  attachments: many(enquiryAttachments),
}));

export const attachmentsRelations = relations(enquiryAttachments, ({ one }) => ({
  enquiry: one(enquiries, {
    fields: [enquiryAttachments.enquiryId],
    references: [enquiries.id],
  }),
}));

export type Enquiry = typeof enquiries.$inferSelect;
export type NewEnquiry = typeof enquiries.$inferInsert;
export type EnquiryAttachment = typeof enquiryAttachments.$inferSelect;
export type Consultation = typeof consultations.$inferSelect;
export type NewConsultation = typeof consultations.$inferInsert;
