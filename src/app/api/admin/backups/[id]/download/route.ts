import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { backupRecords } from "@/lib/db/schema";
import { fail, ok, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/admin/backups/[id]/download — send the backup file to the browser.
 *
 * The file lives outside the public directory, so this route is the only way
 * to reach it.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdmin("backups.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const backupId = Number(id);
  if (!Number.isFinite(backupId)) {
    return fail("That backup could not be found.", 404);
  }

  const [row] = await db
    .select()
    .from(backupRecords)
    .where(eq(backupRecords.id, backupId))
    .limit(1);

  if (!row) return fail("That backup could not be found.", 404);

  const { readFile } = await import("node:fs/promises");
  const body = await readFile(row.storagePath).catch(() => null);
  if (!body) {
    return fail(
      "The backup file is missing from storage. Take a new backup instead.",
      404,
    );
  }

  return new Response(new Uint8Array(body), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="${row.fileName}"`,
      "cache-control": "no-store",
    },
  });
}
