import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { and, eq, gt, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  adminLoginEvents,
  adminPermissions,
  adminRolePermissions,
  adminRoles,
  adminSessions,
  adminUsers,
  activityLogs,
} from "@/lib/db/schema";
import type { PermissionKey } from "./permissions";

export const ADMIN_COOKIE_NAME = "gi_admin_session";

/** Sessions expire after this many seconds of inactivity. */
export const SESSION_IDLE_TIMEOUT_SECONDS = 60 * 60 * 2;
/** A session is hard-capped at this age regardless of activity. */
export const SESSION_ABSOLUTE_TIMEOUT_SECONDS = 60 * 60 * 12;

export const LOCKOUT_THRESHOLD = 5;
export const LOCKOUT_SECONDS = 15 * 60;

export type SessionUser = {
  id: number;
  email: string;
  name: string;
  roleId: number;
  roleKey: string;
  roleName: string;
  canManageSecurity: boolean;
  permissions: PermissionKey[];
  twoFactorEnabled: boolean;
  mustChangePassword: boolean;
  sessionId: string;
};

export function clientIp(headersList: Headers): string {
  const forwarded = headersList.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
  return (headersList.get("x-real-ip") ?? "unknown").slice(0, 64);
}

export function sessionTokenHash(token: string) {
  // Hash the session token before it is stored so a database read cannot be
  // replayed as a valid session.
  return "s_" + createHash("sha256").update(token).digest("hex");
}

/** Create a persistent session row for a user and return the raw token. */
export async function createSession(
  userId: number,
  ip: string,
  userAgent: string,
): Promise<{ token: string; expiresAt: Date }> {
  const token = randomBytes(32).toString("base64url");
  const now = new Date();
  const expiresAt = new Date(
    now.getTime() + SESSION_ABSOLUTE_TIMEOUT_SECONDS * 1000,
  );
  await db.insert(adminSessions).values({
    id: sessionTokenHash(token),
    userId,
    ip,
    userAgent: userAgent.slice(0, 400),
    createdAt: now,
    lastSeenAt: now,
    expiresAt,
  });
  return { token, expiresAt };
}

export async function revokeSession(token: string) {
  await db
    .update(adminSessions)
    .set({ revokedAt: new Date() })
    .where(eq(adminSessions.id, sessionTokenHash(token)));
}

export async function revokeAllSessionsForUser(userId: number) {
  await db
    .update(adminSessions)
    .set({ revokedAt: new Date() })
    .where(
      and(eq(adminSessions.userId, userId), sql`${adminSessions.revokedAt} is null`),
    );
}

export async function logLoginEvent(input: {
  userId?: number | null;
  email: string;
  event:
    | "success"
    | "failure"
    | "locked"
    | "logout"
    | "two_factor_required"
    | "two_factor_failed"
    | "password_reset_requested"
    | "password_reset_completed"
    | "email_verified";
  ip: string;
  userAgent: string;
}) {
  await db.insert(adminLoginEvents).values({
    userId: input.userId ?? null,
    email: input.email,
    event: input.event,
    ip: input.ip,
    userAgent: input.userAgent.slice(0, 400),
  });
}

export async function logActivity(input: {
  userId?: number | null;
  userEmail?: string | null;
  action: string;
  module?: string;
  entity?: string;
  entityId?: string | number;
  detail?: string;
  ip?: string;
}) {
  await db.insert(activityLogs).values({
    userId: input.userId ?? null,
    userEmail: input.userEmail ?? null,
    action: input.action.slice(0, 80),
    module: input.module?.slice(0, 64) ?? null,
    entity: input.entity?.slice(0, 80) ?? null,
    entityId:
      input.entityId === undefined || input.entityId === null
        ? null
        : String(input.entityId).slice(0, 80),
    detail: input.detail ?? null,
    // The address column is limited, so a long value is trimmed rather than
    // allowed to fail the whole action.
    ip: input.ip?.slice(0, 64) ?? null,
  });
}

/**
 * Resolve the current admin session into a user with an explicit permission
 * list. Returns null when there is no valid, unexpired session.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const sessionId = sessionTokenHash(token);
  const rows = await db
    .select({
      sessionId: adminSessions.id,
      expiresAt: adminSessions.expiresAt,
      lastSeenAt: adminSessions.lastSeenAt,
      revokedAt: adminSessions.revokedAt,
      userId: adminUsers.id,
      email: adminUsers.email,
      name: adminUsers.name,
      roleId: adminUsers.roleId,
      status: adminUsers.status,
      twoFactorEnabled: adminUsers.twoFactorEnabled,
      mustChangePassword: adminUsers.mustChangePassword,
      roleKey: adminRoles.key,
      roleName: adminRoles.name,
      canManageSecurity: adminRoles.canManageSecurity,
    })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
    .innerJoin(adminRoles, eq(adminUsers.roleId, adminRoles.id))
    .where(eq(adminSessions.id, sessionId))
    .limit(1);

  const row = rows[0];
  if (!row) return null;
  if (row.revokedAt) return null;
  if (row.status !== "active") return null;

  const now = Date.now();
  if (row.expiresAt.getTime() <= now) return null;
  if (
    now - row.lastSeenAt.getTime() >
    SESSION_IDLE_TIMEOUT_SECONDS * 1000
  ) {
    await db
      .update(adminSessions)
      .set({ revokedAt: new Date() })
      .where(eq(adminSessions.id, sessionId));
    return null;
  }

  const permissionRows = await db
    .select({ key: adminPermissions.key })
    .from(adminRolePermissions)
    .innerJoin(
      adminPermissions,
      eq(adminRolePermissions.permissionId, adminPermissions.id),
    )
    .where(eq(adminRolePermissions.roleId, row.roleId));

  await db
    .update(adminSessions)
    .set({ lastSeenAt: new Date() })
    .where(eq(adminSessions.id, sessionId));

  return {
    id: row.userId,
    email: row.email,
    name: row.name,
    roleId: row.roleId,
    roleKey: row.roleKey,
    roleName: row.roleName,
    canManageSecurity: row.canManageSecurity,
    permissions: permissionRows.map((p) => p.key) as PermissionKey[],
    twoFactorEnabled: row.twoFactorEnabled,
    mustChangePassword: row.mustChangePassword,
    sessionId: row.sessionId,
  };
}

export function hasPermission(
  user: SessionUser | null,
  permission: PermissionKey,
): boolean {
  if (!user) return false;
  return user.permissions.includes(permission);
}

/** Number of admin accounts that currently exist. */
export async function adminUserCount(): Promise<number> {
  const rows = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(adminUsers);
  return rows[0]?.count ?? 0;
}
