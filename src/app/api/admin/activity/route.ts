import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { activityLogs } from "@/lib/db/schema";
import { ok, requireAdmin } from "@/lib/admin/guard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/activity — the audit trail of who changed what.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin("dashboard.view");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const module = url.searchParams.get("module");
  const search = (url.searchParams.get("search") ?? "").trim();
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1") || 1);
  const pageSize = 50;

  const conditions = [];
  if (module && module !== "all") {
    conditions.push(eq(activityLogs.module, module));
  }
  if (search) {
    const pattern = `%${search}%`;
    conditions.push(
      or(
        ilike(activityLogs.action, pattern),
        ilike(activityLogs.detail, pattern),
        ilike(activityLogs.userEmail, pattern),
        ilike(activityLogs.module, pattern),
      )!,
    );
  }

  const where = conditions.length ? and(...conditions) : undefined;

  const rows = await db
    .select()
    .from(activityLogs)
    .where(where)
    .orderBy(desc(activityLogs.createdAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  const totalRow = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(activityLogs)
    .where(where);

  const modules = await db
    .select({ module: activityLogs.module })
    .from(activityLogs)
    .groupBy(activityLogs.module);

  return ok({
    entries: rows,
    total: totalRow[0]?.count ?? 0,
    page,
    pageSize,
    modules: modules
      .map((row) => row.module)
      .filter((value): value is string => Boolean(value)),
  });
}
