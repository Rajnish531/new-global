import { db, pool } from "@/lib/db";
import { pageSections, pages } from "@/lib/db/schema";
const s = await db.select().from(pageSections);
console.log(JSON.stringify(s.filter(r=>r.blockType==="homeFaq"||r.blockType==="homeHero"), null, 2));
await pool.end();
