import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { cmsFaqs } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { text } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = ["draft", "published"] as const;

/** GET /api/admin/faqs */
export async function GET() {
  const guard = await requireAdmin("faqs.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(cmsFaqs)
    .orderBy(asc(cmsFaqs.displayOrder));

  return ok({ faqs: rows });
}

/** POST /api/admin/faqs */
export async function POST(request: Request) {
  const guard = await requireAdmin("faqs.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const question = text(payload.question, 500);
  const answer = text(payload.answer, 5000);
  if (!question) return fail("Write the question.", 400);
  if (!answer) return fail("Write the answer.", 400);

  const count = await db.select().from(cmsFaqs);

  const [created] = await db
    .insert(cmsFaqs)
    .values({
      question,
      answer,
      category: text(payload.category, 120) ?? "general",
      pageSlug: text(payload.pageSlug, 160) ?? "/",
      displayOrder: count.length,
      status: STATUSES.includes(payload.status as never)
        ? (payload.status as (typeof STATUSES)[number])
        : "published",
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Added a question",
    module: "faqs",
    entity: "faq",
    entityId: created.id,
    detail: question,
  });

  return ok({ faq: created });
}
