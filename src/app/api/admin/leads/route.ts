import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { enquiries } from "@/lib/db/schema";
import { ok, requireAdmin } from "@/lib/admin/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import {
  LEAD_STATUSES,
  LEAD_STATUS_LABELS,
  isLeadStatus,
} from "@/lib/admin/lead-status";

export { LEAD_STATUSES, LEAD_STATUS_LABELS };

/**
 * GET /api/admin/leads — the enquiry inbox.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin("leads.view");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const search = (url.searchParams.get("search") ?? "").trim();

  const conditions = [];
  if (status && status !== "all" && isLeadStatus(status)) {
    conditions.push(eq(enquiries.status, status));
  }
  if (search) {
    const pattern = `%${search}%`;
    conditions.push(
      or(
        ilike(enquiries.fullName, pattern),
        ilike(enquiries.email, pattern),
        ilike(enquiries.company, pattern),
        ilike(enquiries.service, pattern),
      )!,
    );
  }

  const rows = await db
    .select()
    .from(enquiries)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(enquiries.createdAt))
    .limit(500);

  const counts = await db
    .select({
      status: enquiries.status,
      count: sql<number>`count(*)::int`,
    })
    .from(enquiries)
    .groupBy(enquiries.status);

  const countByStatus: Record<string, number> = {};
  for (const row of counts) countByStatus[row.status] = row.count;

  return ok({
    leads: rows.map((row) => ({
      ...row,
      description: row.description,
    })),
    statuses: LEAD_STATUSES,
    counts: countByStatus,
    total: rows.length,
  });
}
