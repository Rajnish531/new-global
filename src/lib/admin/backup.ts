import { mkdir, readFile, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { getTableColumns } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  activityLogs,
  adminUsers,
  backupRecords,
  blogCategories,
  blogPosts,
  cmsFaqs,
  cmsIndustries,
  cmsServices,
  cmsTestimonials,
  enquiries,
  enquiryNotes,
  integrations,
  mediaLibrary,
  navigationMenus,
  pageRevisions,
  pages,
  pageSections,
  portfolioProjects,
  redirects,
  seoMetadata,
  siteSettings,
  bookings,
} from "@/lib/db/schema";

/**
 * Backups.
 *
 * A backup is a JSON snapshot of the site content and settings, written
 * outside the public directory so it can never be downloaded by a visitor.
 * Restoring replaces the content with the snapshot, inside a transaction.
 */

export const BACKUP_ROOT = path.join(process.cwd(), ".data", "backups");

/** The tables that make up a restorable snapshot. */
export const BACKUP_TABLES = [
  "site_settings",
  "navigation_menus",
  "pages",
  "page_sections",
  "page_revisions",
  "services",
  "industries",
  "portfolio_projects",
  "blog_categories",
  "blog_posts",
  "faqs",
  "testimonials",
  "media_library",
  "seo_metadata",
  "redirects",
  "enquiries",
  "enquiry_notes",
  "bookings",
  "integrations",
] as const;

export type BackupTable = (typeof BACKUP_TABLES)[number];

type TableRows = Record<string, unknown[]>;

export type BackupPayload = {
  version: 1;
  createdAt: string;
  createdBy: string | null;
  tables: Record<string, unknown[]>;
};

/** Read every restorable table. */
export async function readSnapshot(): Promise<Record<string, unknown[]>> {
  const snapshot: Record<string, unknown[]> = {};

  snapshot.site_settings = await db.select().from(siteSettings);
  snapshot.navigation_menus = await db.select().from(navigationMenus);
  snapshot.pages = await db.select().from(pages);
  snapshot.page_sections = await db.select().from(pageSections);
  snapshot.page_revisions = await db.select().from(pageRevisions);
  snapshot.services = await db.select().from(cmsServices);
  snapshot.industries = await db.select().from(cmsIndustries);
  snapshot.portfolio_projects = await db.select().from(portfolioProjects);
  snapshot.blog_categories = await db.select().from(blogCategories);
  snapshot.blog_posts = await db.select().from(blogPosts);
  snapshot.faqs = await db.select().from(cmsFaqs);
  snapshot.testimonials = await db.select().from(cmsTestimonials);
  snapshot.media_library = await db.select().from(mediaLibrary);
  snapshot.seo_metadata = await db.select().from(seoMetadata);
  snapshot.redirects = await db.select().from(redirects);
  snapshot.enquiries = await db.select().from(enquiries);
  snapshot.enquiry_notes = await db.select().from(enquiryNotes);
  snapshot.bookings = await db.select().from(bookings);
  snapshot.integrations = await db.select().from(integrations);

  return snapshot;
}

/**
 * The insert order matters: a row may reference another table, so parents
 * are restored before children.
 */
const RESTORE_ORDER: BackupTable[] = [
  "site_settings",
  "navigation_menus",
  "pages",
  "page_sections",
  "page_revisions",
  "services",
  "industries",
  "portfolio_projects",
  "blog_categories",
  "blog_posts",
  "faqs",
  "testimonials",
  "media_library",
  "seo_metadata",
  "redirects",
  "enquiries",
  "enquiry_notes",
  "bookings",
  "integrations",
];

/** Write a backup file and return its record details. */
export async function writeBackup(options: {
  kind: "manual" | "scheduled";
  note?: string;
  createdBy?: number;
}) {
  await mkdir(BACKUP_ROOT, { recursive: true });

  const snapshot = await readSnapshot();
  const payload: BackupPayload = {
    version: 1,
    createdAt: new Date().toISOString(),
    createdBy: options.createdBy ? String(options.createdBy) : null,
    tables: snapshot,
  };

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `backup-${stamp}.json`;
  const storagePath = path.join(BACKUP_ROOT, fileName);
  const body = JSON.stringify(payload, null, 2);

  await writeFile(storagePath, body, "utf8");
  const sizeBytes = Buffer.byteLength(body);

  const [record] = await db
    .insert(backupRecords)
    .values({
      fileName,
      storagePath,
      sizeBytes,
      kind: options.kind,
      status: "completed",
      tables: Object.keys(snapshot),
      note: options.note ?? null,
      createdBy: options.createdBy ?? null,
      completedAt: new Date(),
    })
    .returning();

  return { record, fileName, storagePath, sizeBytes };
}

/** Read a stored backup file. */
export async function readBackup(storagePath: string): Promise<BackupPayload> {
  const raw = await readFile(storagePath, "utf8");
  const parsed = JSON.parse(raw) as BackupPayload;

  if (!parsed || parsed.version !== 1 || typeof parsed.tables !== "object") {
    throw new Error("That file is not a backup this site can read.");
  }

  return parsed;
}

/**
 * Turn a stored row back into a row the database accepts.
 *
 * A backup file is JSON, so a date column arrives as an ISO string. The
 * database driver needs a real date, so every date column is revived
 * before the row is written back.
 */
export function reviveRow(table: unknown, row: Record<string, unknown>) {
  const columns = getTableColumns(table as never) as Record<
    string,
    { dataType: string }
  >;

  const revived: Record<string, unknown> = { ...row };

  for (const [key, column] of Object.entries(columns)) {
    if (column.dataType !== "date") continue;
    const value = revived[key];
    if (typeof value !== "string") continue;
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) revived[key] = date;
  }

  return revived;
}

/**
 * Replace the site content with a stored snapshot.
 *
 * The whole restore runs in one transaction, so a failure leaves the site
 * exactly as it was.
 */
export async function restoreBackup(storagePath: string) {
  const payload = await readBackup(storagePath);

  const tableMap: Record<string, any> = {
    site_settings: siteSettings,
    navigation_menus: navigationMenus,
    pages: pages,
    page_sections: pageSections,
    page_revisions: pageRevisions,
    services: cmsServices,
    industries: cmsIndustries,
    portfolio_projects: portfolioProjects,
    blog_categories: blogCategories,
    blog_posts: blogPosts,
    faqs: cmsFaqs,
    testimonials: cmsTestimonials,
    media_library: mediaLibrary,
    seo_metadata: seoMetadata,
    redirects: redirects,
    enquiries: enquiries,
    enquiry_notes: enquiryNotes,
    bookings: bookings,
    integrations: integrations,
  };

  const restored: string[] = [];

  await db.transaction(async (tx) => {
    // Children first, so a delete never orphans a row.
    for (const tableName of [...RESTORE_ORDER].reverse()) {
      const table = tableMap[tableName];
      if (!table) continue;
      await tx.delete(table);
    }

    for (const tableName of RESTORE_ORDER) {
      const table = tableMap[tableName];
      const rows = payload.tables[tableName];
      if (!table || !Array.isArray(rows) || !rows.length) continue;
      await tx.insert(table).values(
        (rows as Record<string, unknown>[]).map((row) =>
          reviveRow(table, row),
        ) as never[],
      );
      restored.push(tableName);
    }
  });

  return { restored, createdAt: payload.createdAt };
}

/** Remove a stored backup file. */
export async function removeBackupFile(storagePath: string) {
  await unlink(storagePath).catch(() => undefined);
}

/** List the backup files on disk. */
export async function listBackupFiles() {
  await mkdir(BACKUP_ROOT, { recursive: true });
  const entries = await readdir(BACKUP_ROOT);
  const files: { name: string; path: string; sizeBytes: number }[] = [];

  for (const name of entries) {
    if (!name.endsWith(".json")) continue;
    const fullPath = path.join(BACKUP_ROOT, name);
    const info = await stat(fullPath).catch(() => null);
    if (!info?.isFile()) continue;
    files.push({ name, path: fullPath, sizeBytes: info.size });
  }

  return files;
}
