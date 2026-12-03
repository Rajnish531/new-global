import { asc, count, eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  adminPermissions,
  adminRolePermissions,
  adminRoles,
  adminUsers,
} from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { nullableText, text } from "@/lib/admin/fields";
import {
  ALL_PERMISSION_KEYS,
  PERMISSIONS,
  type PermissionKey,
} from "@/lib/admin/permissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isPermissionKey(value: unknown): value is PermissionKey {
  return (
    typeof value === "string" &&
    (ALL_PERMISSION_KEYS as string[]).includes(value)
  );
}

/** GET /api/admin/roles — the role list with the permission catalogue. */
export async function GET() {
  const guard = await requireAdmin("users.view");
  if (!guard.ok) return guard.response;

  const roles = await db
    .select()
    .from(adminRoles)
    .orderBy(asc(adminRoles.name));

  const rolePermissions = await db
    .select({
      roleId: adminRolePermissions.roleId,
      key: adminPermissions.key,
    })
    .from(adminRolePermissions)
    .innerJoin(
      adminPermissions,
      eq(adminRolePermissions.permissionId, adminPermissions.id),
    );

  const byRole: Record<number, string[]> = {};
  for (const row of rolePermissions) {
    (byRole[row.roleId] ??= []).push(row.key);
  }

  const memberCounts = await db
    .select({ roleId: adminUsers.roleId, count: count(adminUsers.id) })
    .from(adminUsers)
    .groupBy(adminUsers.roleId);

  const counts: Record<number, number> = {};
  for (const row of memberCounts) counts[row.roleId] = Number(row.count);

  return ok({
    roles: roles.map((role) => ({
      ...role,
      permissions: byRole[role.id] ?? [],
      memberCount: counts[role.id] ?? 0,
    })),
    permissions: PERMISSIONS,
  });
}

/** POST /api/admin/roles — create a role. */
export async function POST(request: Request) {
  const guard = await requireAdmin("roles.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    key?: unknown;
    name?: unknown;
    description?: unknown;
    permissions?: unknown;
  };

  const name = text(payload.name, 120);
  if (!name) return fail("Give the role a name.", 400);

  const key =
    text(payload.key, 64)?.toLowerCase().replace(/[^a-z0-9_]+/g, "_") ??
    name.toLowerCase().replace(/[^a-z0-9_]+/g, "_");

  if (!key) return fail("That role name is not valid.", 400);

  const existing = await db
    .select({ id: adminRoles.id })
    .from(adminRoles)
    .where(eq(adminRoles.key, key))
    .limit(1);
  if (existing.length) {
    return fail("A role already uses that name.", 409);
  }

  const [created] = await db
    .insert(adminRoles)
    .values({
      key,
      name,
      description: nullableText(payload.description, 600),
      isSystem: false,
      canManageSecurity: false,
    })
    .returning();

  await applyPermissions(created.id, payload.permissions);

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created role",
    module: "users",
    entity: "role",
    entityId: String(created.id),
    detail: name,
  });

  return ok({ role: created });
}

/**
 * PATCH /api/admin/roles — rename a role or change what it may do.
 */
export async function PATCH(request: Request) {
  const guard = await requireAdmin("roles.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    id?: unknown;
    name?: unknown;
    description?: unknown;
    permissions?: unknown;
  };

  const id = Number(payload.id);
  if (!Number.isFinite(id)) return fail("That role could not be found.", 404);

  const [role] = await db
    .select()
    .from(adminRoles)
    .where(eq(adminRoles.id, id))
    .limit(1);
  if (!role) return fail("That role could not be found.", 404);

  const updates: Partial<typeof adminRoles.$inferInsert> = {};
  const name = text(payload.name, 120);
  if (name) updates.name = name;
  if (payload.description !== undefined) {
    updates.description = nullableText(payload.description, 600);
  }

  if (Object.keys(updates).length) {
    await db.update(adminRoles).set(updates).where(eq(adminRoles.id, id));
  }

  if (payload.permissions !== undefined) {
    if (role.canManageSecurity) {
      return fail(
        "The Super Admin role always holds every permission and cannot be reduced.",
        400,
      );
    }
    await applyPermissions(id, payload.permissions);
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated role",
    module: "users",
    entity: "role",
    entityId: String(id),
    detail: role.name,
  });

  return ok({ role: { ...role, ...updates } });
}

/** DELETE /api/admin/roles?id= — delete a role that nobody uses. */
export async function DELETE(request: Request) {
  const guard = await requireAdmin("roles.edit");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const id = Number(url.searchParams.get("id"));
  if (!Number.isFinite(id)) return fail("That role could not be found.", 404);

  const [role] = await db
    .select()
    .from(adminRoles)
    .where(eq(adminRoles.id, id))
    .limit(1);
  if (!role) return fail("That role could not be found.", 404);

  if (role.isSystem) {
    return fail("Built-in roles cannot be deleted.", 400);
  }

  const members = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.roleId, id))
    .limit(1);

  if (members.length) {
    return fail(
      "Move the people using this role to another role before deleting it.",
      409,
    );
  }

  await db.delete(adminRoles).where(eq(adminRoles.id, id));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted role",
    module: "users",
    entity: "role",
    entityId: String(id),
    detail: role.name,
  });

  return ok({ deleted: true });
}

/** Replace the permission set for a role. */
async function applyPermissions(roleId: number, permissions: unknown) {
  if (!Array.isArray(permissions)) return;

  const keys = permissions.filter(isPermissionKey);

  const permissionRows = keys.length
    ? await db
        .select({ id: adminPermissions.id, key: adminPermissions.key })
        .from(adminPermissions)
        .where(inArray(adminPermissions.key, keys))
    : [];

  await db
    .delete(adminRolePermissions)
    .where(eq(adminRolePermissions.roleId, roleId));

  if (permissionRows.length) {
    await db.insert(adminRolePermissions).values(
      permissionRows.map((permission) => ({
        roleId,
        permissionId: permission.id,
      })),
    );
  }
}
