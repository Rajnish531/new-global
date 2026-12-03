import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  adminPermissions,
  adminRolePermissions,
  adminRoles,
  adminUsers,
} from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity, revokeAllSessionsForUser } from "@/lib/admin/session";
import { hashPassword, passwordProblems } from "@/lib/admin/password";
import { boolean, integer, nullableText, text } from "@/lib/admin/fields";
import { ALL_PERMISSION_KEYS, PERMISSIONS } from "@/lib/admin/permissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/users — the team list plus the roles and permissions. */
export async function GET() {
  const guard = await requireAdmin("users.view");
  if (!guard.ok) return guard.response;

  const users = await db
    .select({
      id: adminUsers.id,
      email: adminUsers.email,
      name: adminUsers.name,
      status: adminUsers.status,
      roleId: adminUsers.roleId,
      roleKey: adminRoles.key,
      roleName: adminRoles.name,
      twoFactorEnabled: adminUsers.twoFactorEnabled,
      emailVerified: adminUsers.emailVerified,
      lastLoginAt: adminUsers.lastLoginAt,
      failedLoginCount: adminUsers.failedLoginCount,
      lockedUntil: adminUsers.lockedUntil,
      mustChangePassword: adminUsers.mustChangePassword,
      createdAt: adminUsers.createdAt,
    })
    .from(adminUsers)
    .innerJoin(adminRoles, eq(adminUsers.roleId, adminRoles.id))
    .orderBy(asc(adminUsers.name));

  const roles = await db.select().from(adminRoles).orderBy(asc(adminRoles.name));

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

  const permissionsByRole: Record<number, string[]> = {};
  for (const row of rolePermissions) {
    (permissionsByRole[row.roleId] ??= []).push(row.key);
  }

  return ok({
    users,
    roles: roles.map((role) => ({
      ...role,
      permissions: permissionsByRole[role.id] ?? [],
    })),
    permissions: PERMISSIONS,
    allPermissionKeys: ALL_PERMISSION_KEYS,
  });
}

/** POST /api/admin/users — invite a new team member. */
export async function POST(request: Request) {
  const guard = await requireAdmin("users.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    name?: unknown;
    email?: unknown;
    password?: unknown;
    roleId?: unknown;
  };

  const name = text(payload.name, 160);
  const email = text(payload.email, 320)?.toLowerCase();
  const password = typeof payload.password === "string" ? payload.password : "";
  const roleId = integer(payload.roleId);

  if (!name) return fail("Enter the name of the team member.", 400);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Enter a valid email address.", 400);
  }
  if (!roleId) return fail("Choose a role for this person.", 400);

  const problems = passwordProblems(password);
  if (problems.length) {
    return fail(
      `Choose a stronger password. ${problems.join(" ")}`,
      400,
    );
  }

  const [role] = await db
    .select()
    .from(adminRoles)
    .where(eq(adminRoles.id, roleId))
    .limit(1);
  if (!role) return fail("That role could not be found.", 404);

  const existing = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);
  if (existing.length) {
    return fail("An account already uses that email address.", 409);
  }

  const [created] = await db
    .insert(adminUsers)
    .values({
      name,
      email,
      passwordHash: await hashPassword(password),
      roleId,
      status: "active",
      emailVerified: false,
      mustChangePassword: true,
    })
    .returning({ id: adminUsers.id, name: adminUsers.name, email: adminUsers.email });

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created admin user",
    module: "users",
    entity: "user",
    entityId: String(created.id),
    detail: `${created.email} (${role.name})`,
  });

  return ok({ user: created });
}

/**
 * PATCH /api/admin/users — change a person's role, status or password.
 */
export async function PATCH(request: Request) {
  const guard = await requireAdmin("users.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    id?: unknown;
    name?: unknown;
    roleId?: unknown;
    status?: unknown;
    password?: unknown;
    twoFactorEnabled?: unknown;
  };

  const id = integer(payload.id);
  if (!id) return fail("That account could not be found.", 404);

  const [target] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, id))
    .limit(1);
  if (!target) return fail("That account could not be found.", 404);

  const updates: Partial<typeof adminUsers.$inferInsert> = {};

  const name = text(payload.name, 160);
  if (name) updates.name = name;

  if (payload.roleId !== undefined) {
    const roleId = integer(payload.roleId);
    if (!roleId) return fail("That role could not be found.", 404);
    const [role] = await db
      .select()
      .from(adminRoles)
      .where(eq(adminRoles.id, roleId))
      .limit(1);
    if (!role) return fail("That role could not be found.", 404);
    updates.roleId = roleId;
  }

  if (payload.status !== undefined) {
    const status = text(payload.status, 24);
    if (!status || !["active", "suspended", "pending"].includes(status)) {
      return fail("That status is not one this account can have.", 400);
    }
    if (target.id === guard.user.id && status !== "active") {
      return fail("You cannot suspend your own account.", 400);
    }
    updates.status = status;
  }

  if (payload.password !== undefined) {
    const password = typeof payload.password === "string" ? payload.password : "";
    const problems = passwordProblems(password);
    if (problems.length) {
      return fail(
        `Choose a stronger password. ${problems.join(" ")}`,
        400,
      );
    }
    updates.passwordHash = await hashPassword(password);
    updates.mustChangePassword = true;
    updates.failedLoginCount = 0;
    updates.lockedUntil = null;
  }

  if (payload.twoFactorEnabled !== undefined) {
    const enabled = boolean(payload.twoFactorEnabled);
    if (enabled === false) {
      updates.twoFactorEnabled = false;
      updates.twoFactorSecret = null;
      updates.twoFactorPendingSecret = null;
    } else {
      // Turning 2FA on is done by the person themselves, from their account,
      // so the secret never passes through another person's session.
      return fail(
        "Two-factor sign-in can only be turned on by the account owner.",
        400,
      );
    }
  }

  if (!Object.keys(updates).length) {
    return fail("There was nothing to change.", 400);
  }

  updates.updatedAt = new Date();

  const [updated] = await db
    .update(adminUsers)
    .set(updates)
    .where(eq(adminUsers.id, id))
    .returning({
      id: adminUsers.id,
      name: adminUsers.name,
      email: adminUsers.email,
      status: adminUsers.status,
      roleId: adminUsers.roleId,
    });

  if (updates.passwordHash || updates.status === "suspended") {
    await revokeAllSessionsForUser(id);
  }

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated admin user",
    module: "users",
    entity: "user",
    entityId: String(id),
    detail: updated?.email,
  });

  return ok({ user: updated });
}

/** DELETE /api/admin/users?id= — remove a team member. */
export async function DELETE(request: Request) {
  const guard = await requireAdmin("users.edit");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const id = integer(url.searchParams.get("id"));
  if (!id) return fail("That account could not be found.", 404);

  if (id === guard.user.id) {
    return fail("You cannot delete your own account.", 400);
  }

  const [target] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, id))
    .limit(1);
  if (!target) return fail("That account could not be found.", 404);

  await revokeAllSessionsForUser(id);
  await db.delete(adminUsers).where(eq(adminUsers.id, id));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted admin user",
    module: "users",
    entity: "user",
    entityId: String(id),
    detail: target.email,
  });

  return ok({ deleted: true });
}
