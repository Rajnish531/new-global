import { db, pool } from "@/lib/db";
import { pages, pageSections } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
const home = await db.select().from(pages).where(eq(pages.slug, "/")).limit(1);
const rows = await db.select().from(pageSections).where(eq(pageSections.pageId, home[0]!.id)).orderBy(pageSections.sortOrder);
console.log(rows.map(r => `${r.sortOrder} ${r.blockType} vis=${r.isVisible}`).join("\n"));
await pool.end();
