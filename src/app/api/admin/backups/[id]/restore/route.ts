import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { backupRecords } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { restoreBackup } from "@/lib/admin/backup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/admin/backups/[id]/restore — restore the site from a backup.
 *
 * The request must carry the exact confirmation phrase, because this
 * replaces the current content of the site.
 */
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const guard = await requireAdmin("backups.restore");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const backupId = Number(id);
  if (!Number.isFinite(backupId)) {
    return fail("That backup could not be found.", 404);
  }

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);

  const confirmation = String(
    (body.value as { confirmation?: unknown }).confirmation ?? "",
  ).trim();

  if (confirmation !== "RESTORE") {
    return fail(
      "Type RESTORE to confirm. This replaces the current content of the site.",
      400,
    );
  }

  const [row] = await db
    .select()
    .from(backupRecords)
    .where(eq(backupRecords.id, backupId))
    .limit(1);

  if (!row) return fail("That backup could not be found.", 404);
  if (row.status !== "completed") {
    return fail("That backup did not finish, so it cannot be restored.", 409);
  }

  try {
    const result = await restoreBackup(row.storagePath);

    await logActivity({
      userId: guard.user.id,
      userEmail: guard.user.email,
      action: "Restored site from backup",
      module: "backups",
      entity: "backup",
      entityId: String(backupId),
      detail: result.restored.join(", "),
    });

    return ok({
      restored: result.restored,
      restoredAt: new Date().toISOString(),
      backupCreatedAt: result.createdAt,
    });
  } catch (error) {
    console.error("[backups] restore failed", error);
    return fail(
      "The restore could not be completed, so nothing was changed. Please try again or ask your developer for help.",
      500,
    );
  }
}
