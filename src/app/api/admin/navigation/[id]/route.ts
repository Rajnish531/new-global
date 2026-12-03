import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { navigationMenus } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import {
  boolean,
  integer,
  nullableText,
  safeHref,
  text,
} from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

async function findItem(id: number) {
  const [row] = await db
    .select()
    .from(navigationMenus)
    .where(eq(navigationMenus.id, id))
    .limit(1);
  return row ?? null;
}

/** PATCH /api/admin/navigation/[id] — rename, move or hide one menu item. */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("settings.edit");
  if (!guard.ok) return guard.response;

  const { id: idValue } = await context.params;
  const id = integer(idValue);
  if (!id) return fail("That menu item could not be found.", 404);

  const row = await findItem(id);
  if (!row) return fail("That menu item could not be found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const patch = (body.value ?? {}) as Record<string, unknown>;

  const updates: Partial<typeof navigationMenus.$inferInsert> = {};

  const label = text(patch.label, 160);
  if (label) updates.label = label;

  if (patch.href !== undefined) {
    const href = safeHref(patch.href);
    if (!href) {
      return fail("Enter a valid address, such as /services or https://example.com.", 400);
    }
    updates.href = href;
  }

  if (patch.description !== undefined) {
    updates.description = nullableText(patch.description, 600);
  }
  if (patch.groupTitle !== undefined) {
    updates.groupTitle = nullableText(patch.groupTitle, 120);
  }
  if (patch.isVisible !== undefined) {
    updates.isVisible = boolean(patch.isVisible) ?? true;
  }
  if (patch.displayOrder !== undefined) {
    updates.displayOrder = integer(patch.displayOrder) ?? 0;
  }
  if (patch.parentId !== undefined) {
    updates.parentId =
      patch.parentId === null || patch.parentId === ""
        ? null
        : (integer(patch.parentId) ?? null);
  }

  if (!Object.keys(updates).length) return fail("There was nothing to change.", 400);

  await db.update(navigationMenus).set(updates).where(eq(navigationMenus.id, id));

  const [updated] = await db
    .select()
    .from(navigationMenus)
    .where(eq(navigationMenus.id, id))
    .limit(1);

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated navigation",
    module: "navigation",
    entity: "navigation",
    entityId: String(id),
    detail: updated?.label ?? row.label,
  });

  return ok({ item: updated, updated: true });
}

/** DELETE /api/admin/navigation/[id] — remove one menu item. */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("settings.edit");
  if (!guard.ok) return guard.response;

  const { id: idValue } = await context.params;
  const id = integer(idValue);
  if (!id) return fail("That menu item could not be found.", 404);

  const row = await findItem(id);
  if (!row) return fail("That menu item could not be found.", 404);

  await db.delete(navigationMenus).where(eq(navigationMenus.id, id));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted navigation item",
    module: "navigation",
    entity: "navigation",
    entityId: String(id),
    detail: row.label,
  });

  return ok({ deleted: true });
}
