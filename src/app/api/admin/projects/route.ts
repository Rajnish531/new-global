import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { portfolioProjects } from "@/lib/db/schema";
import { fail, ok, readJson, requireAdmin } from "@/lib/admin/guard";
import { logActivity } from "@/lib/admin/session";
import { slugify, text, safeHref } from "@/lib/admin/fields";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES = ["draft", "published", "archived"] as const;
const KINDS = ["client", "internal", "concept"] as const;

/** GET /api/admin/projects */
export async function GET() {
  const guard = await requireAdmin("portfolio.view");
  if (!guard.ok) return guard.response;

  const rows = await db
    .select()
    .from(portfolioProjects)
    .orderBy(asc(portfolioProjects.displayOrder));

  return ok({ projects: rows });
}

/** POST /api/admin/projects */
export async function POST(request: Request) {
  const guard = await requireAdmin("portfolio.edit");
  if (!guard.ok) return guard.response;

  const body = await readJson(request);
  if (!body.ok) return fail(body.message, 400);
  const payload = body.value as Record<string, unknown>;

  const name = text(payload.name, 200);
  if (!name) return fail("Give the project a name.", 400);

  const slug = slugify(String(payload.slug ?? name));
  if (!slug) return fail("That project address is not valid.", 400);

  const existing = await db
    .select({ id: portfolioProjects.id })
    .from(portfolioProjects)
    .where(eq(portfolioProjects.slug, slug))
    .limit(1);
  if (existing.length) {
    return fail("A project already uses that address.", 409);
  }

  const kind = KINDS.includes(payload.kind as never)
    ? (payload.kind as (typeof KINDS)[number])
    : "concept";

  const count = await db.select().from(portfolioProjects);

  const [created] = await db
    .insert(portfolioProjects)
    .values({
      slug,
      name,
      kind,
      kindLabel:
        text(payload.kindLabel, 80) ??
        (kind === "client"
          ? "Client project"
          : kind === "internal"
            ? "Internal product"
            : "Concept demonstration"),
      kindNote: text(payload.kindNote, 1000) ?? null,
      sector: text(payload.sector, 160) ?? null,
      accent: text(payload.accent, 24) ?? "blue",
      summary: text(payload.summary, 2000) ?? null,
      image: safeHref(payload.image) ?? null,
      imageAlt: text(payload.imageAlt, 300) ?? null,
      challenge: text(payload.challenge, 6000) ?? null,
      solution: text(payload.solution, 6000) ?? null,
      outcome: text(payload.outcome, 3000) ?? null,
      outcomeNote: text(payload.outcomeNote, 1000) ?? null,
      projectUrl: text(payload.projectUrl, 600) ?? null,
      seoTitle: text(payload.seoTitle, 200) ?? null,
      seoDescription: text(payload.seoDescription, 500) ?? null,
      focusKeyword: text(payload.focusKeyword, 120) ?? null,
      status: STATUSES.includes(payload.status as never)
        ? (payload.status as (typeof STATUSES)[number])
        : "draft",
      featured: payload.featured === true,
      displayOrder: count.length,
      publishedAt: new Date(),
    })
    .returning();

  await logActivity({
    userId: guard.user.id,
    userEmail: guard.user.email,
    action: "Created a portfolio project",
    module: "portfolio",
    entity: "project",
    entityId: created.id,
    detail: name,
  });

  return ok({ project: created });
}
