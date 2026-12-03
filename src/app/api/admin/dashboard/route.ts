import { and, count, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  activityLogs,
  adminUsers,
  backupRecords,
  blogPosts,
  bookings,
  cmsServices,
  consultations,
  enquiries,
  pageSections,
  pages,
  portfolioProjects,
} from "@/lib/db/schema";
import { fail, ok, requireAdmin } from "@/lib/admin/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/dashboard
 * Every figure comes from the database. Nothing here is simulated.
 */
export async function GET() {
  const guard = await requireAdmin("dashboard.view");
  if (!guard.ok) return guard.response;

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [
    pageCounts,
    postCounts,
    projectCounts,
    enquiryCounts,
    bookingCounts,
    recentActivity,
    recentLeads,
    recentBookings,
    userCount,
    lastBackup,
  ] = await Promise.all([
    db
      .select({
        total: count(),
        published: sql<number>`count(*) filter (where status = 'published')::int`,
        draft: sql<number>`count(*) filter (where status = 'draft')::int`,
        scheduled: sql<number>`count(*) filter (where status = 'scheduled')::int`,
        archived: sql<number>`count(*) filter (where status = 'archived')::int`,
      })
      .from(pages),
    db
      .select({
        total: count(),
        published: sql<number>`count(*) filter (where status = 'published')::int`,
        draft: sql<number>`count(*) filter (where status = 'draft')::int`,
      })
      .from(blogPosts),
    db
      .select({
        total: count(),
        published: sql<number>`count(*) filter (where status = 'published')::int`,
        client: sql<number>`count(*) filter (where kind = 'client')::int`,
        internal: sql<number>`count(*) filter (where kind = 'internal')::int`,
        concept: sql<number>`count(*) filter (where kind = 'concept')::int`,
      })
      .from(portfolioProjects),
    db
      .select({
        total: count(),
        new: sql<number>`count(*) filter (where status = 'new')::int`,
        pending: sql<number>`count(*) filter (where status = 'contacted')::int`,
        won: sql<number>`count(*) filter (where status = 'won')::int`,
        thisMonth: sql<number>`count(*) filter (where ${enquiries.createdAt} >= ${startOfMonth})::int`,
      })
      .from(enquiries),
    db
      .select({
        total: count(),
        requested: sql<number>`count(*) filter (where status = 'requested')::int`,
        confirmed: sql<number>`count(*) filter (where status = 'confirmed')::int`,
        cancelled: sql<number>`count(*) filter (where status = 'cancelled')::int`,
      })
      .from(bookings),
    db
      .select()
      .from(activityLogs)
      .orderBy(desc(activityLogs.createdAt))
      .limit(12),
    db
      .select()
      .from(enquiries)
      .orderBy(desc(enquiries.createdAt))
      .limit(6),
    db
      .select()
      .from(bookings)
      .orderBy(desc(bookings.createdAt))
      .limit(6),
    db.select({ count: count() }).from(adminUsers),
    db
      .select()
      .from(backupRecords)
      .orderBy(desc(backupRecords.createdAt))
      .limit(1),
  ]);

  // The website health block only reports facts we can actually check.
  const [
    servicesCount,
    sectionsCount,
    unverifiedUsers,
    failedEmailCount,
  ] = await Promise.all([
    db.select({ count: count() }).from(cmsServices),
    db.select({ count: count() }).from(pageSections),
    db
      .select({ count: count() })
      .from(adminUsers)
      .where(eq(adminUsers.emailVerified, false)),
    db
      .select({ count: count() })
      .from(enquiries)
      .where(eq(enquiries.emailDelivered, false)),
  ]);

  const health = {
    database: "connected",
    servicesRegistered: servicesCount[0]?.count ?? 0,
    pageSections: sectionsCount[0]?.count ?? 0,
    adminUsers: userCount[0]?.count ?? 0,
    unverifiedAdmins: unverifiedUsers[0]?.count ?? 0,
    enquiriesAwaitingEmail: failedEmailCount[0]?.count ?? 0,
    analyticsConnected: false,
  };

  return ok({
    pages: pageCounts[0],
    posts: postCounts[0],
    portfolio: projectCounts[0],
    enquiries: enquiryCounts[0],
    bookings: bookingCounts[0],
    recentActivity,
    recentLeads,
    recentBookings,
    health,
    lastBackup: lastBackup[0] ?? null,
  });
}
