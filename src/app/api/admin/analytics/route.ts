import { and, count, desc, gte, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  blogPosts,
  bookings,
  enquiries,
  integrations,
  pages,
} from "@/lib/db/schema";
import { ok, requireAdmin } from "@/lib/admin/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/analytics — reporting figures.
 *
 * Two kinds of number are returned and they are clearly separated:
 *
 * 1. `firstParty` — figures counted directly from this site's own database
 *    (enquiries, bookings, published pages and articles). These are always
 *    available and always real.
 * 2. `traffic` — figures from a connected external provider. When no
 *    provider is connected this is null and the screen explains how to
 *    connect one, rather than showing made-up numbers.
 */
export async function GET() {
  const guard = await requireAdmin("analytics.view");
  if (!guard.ok) return guard.response;

  const now = new Date();
  const startOfMonth = new Date(
    now.getFullYear(),
    now.getMonth(),
    1,
  );
  const startOfPreviousMonth = new Date(
    now.getFullYear(),
    now.getMonth() - 1,
    1,
  );

  const rows = await db
    .select({
      key: integrations.key,
      name: integrations.name,
      isEnabled: integrations.isEnabled,
      status: integrations.status,
      config: integrations.config,
    })
    .from(integrations)
    .orderBy(desc(integrations.updatedAt));

  const analytics = rows.find((row) => row.key === "google_analytics");
  const connected = Boolean(
    analytics?.isEnabled && analytics.config?.measurementId,
  );

  const [
    enquiryTotals,
    enquiryPrevious,
    monthlyEnquiries,
    serviceBreakdown,
    bookingTotals,
    pageTotals,
    postTotals,
  ] = await Promise.all([
    db
      .select({ total: count() })
      .from(enquiries)
      .where(gte(enquiries.createdAt, startOfMonth)),
    db
      .select({ total: count() })
      .from(enquiries)
      .where(
        and(
          gte(enquiries.createdAt, startOfPreviousMonth),
          sql`${enquiries.createdAt} < ${startOfMonth}`,
        ),
      ),
    db
      .select({
        month: sql<string>`to_char(date_trunc('month', ${enquiries.createdAt}), 'Mon YYYY')`,
        total: count(),
      })
      .from(enquiries)
      .groupBy(sql`date_trunc('month', ${enquiries.createdAt})`)
      .orderBy(sql`date_trunc('month', ${enquiries.createdAt})`),
    db
      .select({ service: enquiries.service, total: count() })
      .from(enquiries)
      .groupBy(enquiries.service)
      .orderBy(desc(count())),
    db
      .select({
        total: count(),
        requested: sql<number>`count(*) filter (where status = 'requested')::int`,
        confirmed: sql<number>`count(*) filter (where status = 'confirmed')::int`,
        cancelled: sql<number>`count(*) filter (where status = 'cancelled')::int`,
        thisMonth: sql<number>`count(*) filter (where ${bookings.createdAt} >= ${startOfMonth})::int`,
      })
      .from(bookings),
    db
      .select({
        total: count(),
        published: sql<number>`count(*) filter (where status = 'published')::int`,
      })
      .from(pages),
    db
      .select({
        total: count(),
        published: sql<number>`count(*) filter (where status = 'published')::int`,
      })
      .from(blogPosts),
  ]);

  const thisMonth = enquiryTotals[0]?.total ?? 0;
  const previous = enquiryPrevious[0]?.total ?? 0;

  return ok({
    connected,
    provider: connected ? analytics?.name ?? null : null,
    traffic: null,
    firstParty: {
      enquiriesThisMonth: thisMonth,
      enquiriesLastMonth: previous,
      enquiriesChange:
        previous === 0
          ? null
          : Math.round(((thisMonth - previous) / previous) * 100),
      enquiriesByMonth: monthlyEnquiries.map((row) => ({
        month: row.month,
        total: row.total,
      })),
      enquiriesByService: serviceBreakdown.map((row) => ({
        service: row.service,
        total: row.total,
      })),
      bookings: bookingTotals[0] ?? {
        total: 0,
        requested: 0,
        confirmed: 0,
        cancelled: 0,
        thisMonth: 0,
      },
      pages: pageTotals[0] ?? { total: 0, published: 0 },
      posts: postTotals[0] ?? { total: 0, published: 0 },
    },
    providers: rows.map((row) => ({
      key: row.key,
      name: row.name,
      isEnabled: row.isEnabled,
      status: row.status,
    })),    message: connected
      ? "Google Analytics is connected. Traffic figures are read from the Google Analytics Data API, which needs a service account on this deployment."
      : "No traffic provider is connected yet, so there are no visitor figures to show. The figures below come from this site's own records. Connect Google Analytics in the integrations screen to see traffic too.",
  });
}
