import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminUsers, enquiries, enquiryNotes } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";
import { isLeadStatus } from "@/lib/admin/lead-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

/** GET /api/admin/leads/[id] — one enquiry with its notes and owner. */
export async function GET(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("leads.view");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) return fail("That enquiry could not be found.", 404);

  const [lead] = await db
    .select()
    .from(enquiries)
    .where(eq(enquiries.id, leadId))
    .limit(1);
  if (!lead) return fail("That enquiry could not be found.", 404);

  const notes = await db
    .select()
    .from(enquiryNotes)
    .where(eq(enquiryNotes.enquiryId, leadId))
    .orderBy(asc(enquiryNotes.createdAt));

  return ok({ lead, notes });
}

/** PATCH /api/admin/leads/[id] — status, owner, follow-up date. */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("leads.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) return fail("That enquiry could not be found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as {
    status?: unknown;
    assignedTo?: unknown;
    followUpAt?: unknown;
  };

  const updates: Partial<typeof enquiries.$inferInsert> = {};

  if (payload.status !== undefined) {
    if (!isLeadStatus(payload.status)) {
      return fail("That status is not one of the pipeline stages.", 400);
    }
    updates.status = payload.status;
  }

  if (payload.assignedTo !== undefined) {
    if (payload.assignedTo === null || payload.assignedTo === "") {
      updates.assignedTo = null;
    } else {
      const ownerId = Number(payload.assignedTo);
      if (!Number.isFinite(ownerId)) {
        return fail("That team member could not be found.", 400);
      }
      const [owner] = await db
        .select({ id: adminUsers.id })
        .from(adminUsers)
        .where(eq(adminUsers.id, ownerId))
        .limit(1);
      if (!owner) return fail("That team member could not be found.", 404);
      updates.assignedTo = ownerId;
    }
  }

  if (payload.followUpAt !== undefined) {
    if (payload.followUpAt === null || payload.followUpAt === "") {
      updates.followUpAt = null;
    } else {
      const date = new Date(String(payload.followUpAt));
      if (Number.isNaN(date.getTime())) {
        return fail("That follow-up date is not a valid date.", 400);
      }
      updates.followUpAt = date;
    }
  }

  if (!Object.keys(updates).length) {
    return fail("There was nothing to change.", 400);
  }

  const [updated] = await db
    .update(enquiries)
    .set(updates)
    .where(eq(enquiries.id, leadId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated enquiry",
    module: "leads",
    entity: "enquiry",
    entityId: String(leadId),
    detail: updates.status ? `Status: ${updates.status}` : "Details updated",
  });

  return ok({ lead: updated });
}

/** POST /api/admin/leads/[id] — add an internal note. */
export async function POST(request: Request, context: RouteContext) {
  const guard = await requireAdmin("leads.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const leadId = Number(id);
  if (!Number.isFinite(leadId)) return fail("That enquiry could not be found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as { note?: unknown };

  const note = text(payload.note, 4000);
  if (!note) return fail("Write the note before saving it.", 400);

  const [created] = await db
    .insert(enquiryNotes)
    .values({
      enquiryId: leadId,
      note,
      createdBy: guard.user.id,
      createdByEmail: guard.user.email,
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Added note to enquiry",
    module: "leads",
    entity: "enquiry",
    entityId: String(leadId),
  });

  return ok({ note: created });
}

/** DELETE /api/admin/leads/[id]/notes — remove a note. */
export async function DELETE(request: Request, context: RouteContext) {
  const guard = await requireAdmin("leads.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const url = new URL(request.url);
  const noteId = Number(url.searchParams.get("noteId"));
  if (!Number.isFinite(noteId)) return fail("That note could not be found.", 404);

  const [deleted] = await db
    .delete(enquiryNotes)
    .where(eq(enquiryNotes.id, noteId))
    .returning();

  if (!deleted) return fail("That note could not be found.", 404);

  return ok({ deleted: true });
}
