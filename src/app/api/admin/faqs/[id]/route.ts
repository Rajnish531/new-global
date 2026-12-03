import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsFaqs } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const STATUSES = ["draft", "published"] as const;

/** PATCH /api/admin/faqs/[id] */
export async function PATCH(request: Request, context: RouteContext) {
  const guard = await requireAdmin("faqs.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const faqId = Number(id);
  if (!Number.isInteger(faqId)) return fail("That question was not found.", 404);

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const existing = await db
    .select()
    .from(cmsFaqs)
    .where(eq(cmsFaqs.id, faqId))
    .limit(1);
  const faq = existing[0];
  if (!faq) return fail("That question was not found.", 404);

  const updates: Partial<typeof cmsFaqs.$inferInsert> = {
    updatedAt: new Date(),
  };

  if (payload.question !== undefined) {
    const question = text(payload.question, 500);
    if (!question) return fail("Write the question.", 400);
    updates.question = question;
  }

  if (payload.answer !== undefined) {
    const answer = text(payload.answer, 5000);
    if (!answer) return fail("Write the answer.", 400);
    updates.answer = answer;
  }

  if (payload.category !== undefined) {
    updates.category = text(payload.category, 120) ?? "general";
  }

  if (payload.pageSlug !== undefined) {
    updates.pageSlug = text(payload.pageSlug, 160) ?? "/";
  }

  if (payload.status !== undefined) {
    if (!STATUSES.includes(payload.status as never)) {
      return fail("Choose a valid status.", 400);
    }
    updates.status = payload.status as (typeof STATUSES)[number];
  }

  if (payload.displayOrder !== undefined) {
    const order = Number(payload.displayOrder);
    if (Number.isFinite(order)) updates.displayOrder = Math.round(order);
  }

  const [updated] = await db
    .update(cmsFaqs)
    .set(updates)
    .where(eq(cmsFaqs.id, faqId))
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Updated a question",
    module: "faqs",
    entity: "faq",
    entityId: faqId,
    detail: updated.question,
  });

  return ok({ faq: updated });
}

/** DELETE /api/admin/faqs/[id] */
export async function DELETE(_request: Request, context: RouteContext) {
  const guard = await requireAdmin("faqs.edit");
  if (!guard.ok) return guard.response;

  const { id } = await context.params;
  const faqId = Number(id);
  if (!Number.isInteger(faqId)) return fail("That question was not found.", 404);

  const existing = await db
    .select()
    .from(cmsFaqs)
    .where(eq(cmsFaqs.id, faqId))
    .limit(1);
  const faq = existing[0];
  if (!faq) return fail("That question was not found.", 404);

  await db.delete(cmsFaqs).where(eq(cmsFaqs.id, faqId));

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Removed a question",
    module: "faqs",
    entity: "faq",
    entityId: faqId,
    detail: faq.question,
  });

  return ok({ deleted: true });
}
