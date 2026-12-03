import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { backupRecords } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";
import { writeBackup } from "@/lib/admin/backup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/backups — the backup history. */
export async function GET() {
  const guard = await requireAdmin("backups.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(backupRecords)
    .orderBy(desc(backupRecords.createdAt))
    .limit(100);

  return ok({ backups: rows });
}

/**
 * POST /api/admin/backups — take a backup now.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin("backups.run");
  if (!guard.ok) return guard.response;

  let note: string | undefined;
  try {
    const body = await readJson(request);
    if (body.ok) note = text((body.value as { note?: unknown }).note, 200);
  } catch {
    note = undefined;
  }

  try {
    const { record, fileName, sizeBytes } = await writeBackup({
      kind: "manual",
      note,
      createdBy: guard.user.id,
    });

    await logActivity({
      userId: guard.user.id,
      userEmail: guard.user.email,
      action: "Created backup",
      module: "backups",
      entity: "backup",
      entityId: String(record.id),
      detail: fileName,
    });

    return ok({ backup: record, fileName, sizeBytes });
  } catch (error) {
    console.error("[backups] create failed", error);
    return fail(
      "The backup could not be finished. Please try again, or ask your developer to check the storage folder.",
      500,
    );
  }
}

/**
 * DELETE /api/admin/backups?id= — remove a backup and its file.
 */
export async function DELETE(request: Request) {
  const guard = await requireAdmin("backups.run");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const id = Number(url.searchParams.get("id"));
  if (!Number.isFinite(id)) return fail("That backup could not be found.", 404);

  const [row] = await db
    .select()
    .from(backupRecords)
    .where(eq(backupRecords.id, id))
    .limit(1);
  if (!row) return fail("That backup could not be found.", 404);

  const { removeBackupFile } = await import("@/lib/admin/backup");
  await removeBackupFile(row.storagePath);
  await db.delete(backupRecords).where(eq(backupRecords.id, id));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted backup",
    module: "backups",
    entity: "backup",
    entityId: String(id),
    detail: row.fileName,
  });

  return ok({ deleted: true });
}
