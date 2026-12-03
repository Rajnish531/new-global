import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { navigationMenus } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { boolean, integer, nullableText, safeHref, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/navigation — header and footer menus. */
export async function GET() {
  const guard = await requireAdmin("settings.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(navigationMenus)
    .orderBy(
      asc(navigationMenus.location),
      asc(navigationMenus.displayOrder),
      asc(navigationMenus.id),
    );

  return ok({ items: rows });
}

/** POST /api/admin/navigation — add a menu item. */
export async function POST(request: Request) {
  const guard = await requireAdmin("settings.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    location?: unknown;
    groupTitle?: unknown;
    label?: unknown;
    href?: unknown;
    description?: unknown;
    parentId?: unknown;
    isVisible?: unknown;
    displayOrder?: unknown;
  };

  const label = text(payload.label, 160);
  if (!label) return fail("Give the link a name.", 400);

  const href = safeHref(payload.href);
  if (!href) {
    return fail("Enter a valid address, such as /services or https://example.com.", 400);
  }

  const location = payload.location === "footer" ? "footer" : "header";
  const parentId = integer(payload.parentId);

  if (parentId) {
    const [parent] = await db
      .select({ id: navigationMenus.id, location: navigationMenus.location })
      .from(navigationMenus)
      .where(eq(navigationMenus.id, parentId))
      .limit(1);
    if (!parent) return fail("That parent menu item could not be found.", 404);
  }

  const [created] = await db
    .insert(navigationMenus)
    .values({
      location,
      groupTitle: nullableText(payload.groupTitle, 120),
      label,
      href,
      description: nullableText(payload.description, 600),
      parentId: parentId ?? null,
      isVisible: boolean(payload.isVisible) ?? true,
      displayOrder: integer(payload.displayOrder) ?? 0,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Added navigation item",
    module: "navigation",
    entity: "navigation",
    entityId: String(created.id),
    detail: label,
  });

  return ok({ item: created });
}

/**
 * PATCH /api/admin/navigation — reorder items, rename them or hide them.
 */
export async function PATCH(request: Request) {
  const guard = await requireAdmin("settings.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    order?: unknown;
    updates?: unknown;
  };

  if (Array.isArray(payload.order)) {
    const ids = payload.order.map((value) => integer(value)).filter(Boolean) as number[];
    for (const [index, id] of ids.entries()) {
      await db
        .update(navigationMenus)
        .set({ displayOrder: index })
        .where(eq(navigationMenus.id, id));
    }

    await logActivity({
      userId: guard.user.id,
      userEmail: guard.user.email,
      action: "Reordered navigation",
      module: "navigation",
      entity: "navigation",
      detail: `${ids.length} items`,
    });

    return ok({ reordered: ids.length });
  }

  if (payload.updates && typeof payload.updates === "object") {
    const entries = Object.entries(payload.updates as Record<string, unknown>);
    const changed: string[] = [];

    for (const [idValue, patchValue] of entries) {
      const id = integer(idValue);
      if (!id) continue;
      const patch = (patchValue ?? {}) as Record<string, unknown>;

      const updates: Partial<typeof navigationMenus.$inferInsert> = {};
      const label = text(patch.label, 160);
      if (label) updates.label = label;

      const href = safeHref(patch.href);
      if (href) updates.href = href;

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

      if (!Object.keys(updates).length) continue;

      await db
        .update(navigationMenus)
        .set(updates)
        .where(eq(navigationMenus.id, id));
      changed.push(label ?? `#${id}`);
    }

    await logActivity({
      userId: guard.user.id,
      userEmail: guard.user.email,
      action: "Updated navigation",
      module: "navigation",
      entity: "navigation",
      detail: changed.join(", "),
    });

    return ok({ updated: changed.length });
  }

  return fail("There was nothing to change.", 400);
}

/** DELETE /api/admin/navigation?id= — remove a menu item. */
export async function DELETE(request: Request) {
  const guard = await requireAdmin("settings.edit");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const id = integer(url.searchParams.get("id"));
  if (!id) return fail("That menu item could not be found.", 404);

  const [row] = await db
    .select()
    .from(navigationMenus)
    .where(eq(navigationMenus.id, id))
    .limit(1);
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
