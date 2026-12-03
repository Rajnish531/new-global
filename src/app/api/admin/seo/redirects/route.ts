import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { redirects } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { boolean, integer, safeHref, text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/seo/redirects — the redirect table. */
export async function GET() {
  const guard = await requireAdmin("seo.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(redirects)
    .orderBy(asc(redirects.fromPath))
    .limit(1000);

  return ok({ redirects: rows });
}

/** POST /api/admin/seo/redirects — create a redirect. */
export async function POST(request: Request) {
  const guard = await requireAdmin("seo.redirects");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    fromPath?: unknown;
    toPath?: unknown;
    statusCode?: unknown;
    isActive?: unknown;
  };

  const fromPath = text(payload.fromPath, 300);
  if (!fromPath || !fromPath.startsWith("/")) {
    return fail("The old address must start with a slash, such as /old-page.", 400);
  }

  const toPath = safeHref(payload.toPath);
  if (!toPath) {
    return fail("Enter the address visitors should be sent to.", 400);
  }

  const statusCode = integer(payload.statusCode) ?? 301;
  if (statusCode !== 301 && statusCode !== 302) {
    return fail("A redirect must be a 301 (permanent) or 302 (temporary).", 400);
  }

  if (fromPath === toPath) {
    return fail("The old and new addresses must be different.", 400);
  }

  const existing = await db
    .select({ id: redirects.id })
    .from(redirects)
    .where(eq(redirects.fromPath, fromPath))
    .limit(1);

  if (existing.length) {
    return fail("A redirect for that address already exists.", 409);
  }

  const [created] = await db
    .insert(redirects)
    .values({
      fromPath,
      toPath,
      statusCode,
      isActive: boolean(payload.isActive) ?? true,
      createdBy: guard.user.id,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created redirect",
    module: "seo",
    entity: "redirect",
    entityId: String(created.id),
    detail: `${fromPath} → ${toPath}`,
  });

  return ok({ redirect: created });
}

/** PATCH /api/admin/seo/redirects — change or switch off a redirect. */
export async function PATCH(request: Request) {
  const guard = await requireAdmin("seo.redirects");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    id?: unknown;
    toPath?: unknown;
    statusCode?: unknown;
    isActive?: unknown;
  };

  const id = integer(payload.id);
  if (!id) return fail("That redirect could not be found.", 404);

  const updates: Partial<typeof redirects.$inferInsert> = {};

  const toPath = safeHref(payload.toPath);
  if (toPath) updates.toPath = toPath;

  if (payload.statusCode !== undefined) {
    const statusCode = integer(payload.statusCode);
    if (statusCode !== 301 && statusCode !== 302) {
      return fail("A redirect must be a 301 (permanent) or 302 (temporary).", 400);
    }
    updates.statusCode = statusCode;
  }

  if (payload.isActive !== undefined) {
    updates.isActive = boolean(payload.isActive) ?? true;
  }

  if (!Object.keys(updates).length) {
    return fail("There was nothing to change.", 400);
  }

  const [updated] = await db
    .update(redirects)
    .set(updates)
    .where(eq(redirects.id, id))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated redirect",
    module: "seo",
    entity: "redirect",
    entityId: String(id),
    detail: updated?.toPath,
  });

  return ok({ redirect: updated });
}

/** DELETE /api/admin/seo/redirects?id= — remove a redirect. */
export async function DELETE(request: Request) {
  const guard = await requireAdmin("seo.redirects");
  if (!guard.ok) return guard.response;

  const url = new URL(request.url);
  const id = integer(url.searchParams.get("id"));
  if (!id) return fail("That redirect could not be found.", 404);

  const [row] = await db
    .select()
    .from(redirects)
    .where(eq(redirects.id, id))
    .limit(1);
  if (!row) return fail("That redirect could not be found.", 404);

  await db.delete(redirects).where(eq(redirects.id, id));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Deleted redirect",
    module: "seo",
    entity: "redirect",
    entityId: String(id),
    detail: row.fromPath,
  });

  return ok({ deleted: true });
}
