import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { enquiries } from "@/lib/db/schema";
import { fail, requireAdmin, toCsv } from "@/lib/admin/guard";
import { isLeadStatus } from "@/lib/admin/lead-status";
import { logActivity } from "@/lib/admin/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/leads/export — download the enquiry list as a CSV file.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin("leads.edit");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const status = url.searchParams.get("status");

  const rows = status && status !== "all" && isLeadStatus(status)
    ? await db
        .select()
        .from(enquiries)
        .where(eq(enquiries.status, status))
        .orderBy(desc(enquiries.createdAt))
        .limit(2000)
    : await db
        .select()
        .from(enquiries)
        .orderBy(desc(enquiries.createdAt))
        .limit(2000);

  const csv = toCsv(
    [
      "Received",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Country",
      "Service",
      "Budget",
      "Timeline",
      "Preferred contact",
      "Status",
      "Message",
    ],
    rows.map((row) => [
      row.createdAt.toISOString(),
      row.fullName,
      row.email,
      row.phone ?? "",
      row.company ?? "",
      row.country ?? "",
      row.service,
      row.budget ?? "",
      row.timeline ?? "",
      row.preferredContact ?? "",
      row.status,
      row.description,
    ]),
  );

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Exported enquiries",
    module: "leads",
    entity: "enquiry",
    detail: `${rows.length} rows`,
  });

  return new Response(csv, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="enquiries-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
    },
  });
}
