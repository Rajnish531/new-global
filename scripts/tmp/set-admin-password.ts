import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { db, pool } from "@/lib/db";
import { adminUsers } from "@/lib/db/schema";
import { hashPassword } from "@/lib/admin/password";

const email = "owner@globalinfosofts.com";

// Unambiguous characters only. No quotes, no '#', no '$', no spaces, so the
// value is safe to copy into a password field and to store in the .env file
// without quoting.
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

function generate(length = 20) {
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

const password = process.argv[2] ?? generate();

const [user] = await db
  .select({ id: adminUsers.id })
  .from(adminUsers)
  .where(eq(adminUsers.email, email))
  .limit(1);

if (!user) {
  console.error("No admin account with that address.");
  await pool.end();
  process.exit(1);
}

await db
  .update(adminUsers)
  .set({
    passwordHash: await hashPassword(password),
    failedLoginCount: 0,
    lockedUntil: null,
    mustChangePassword: false,
    updatedAt: new Date(),
  })
  .where(eq(adminUsers.id, user.id));

console.log(`PASSWORD=${password}`);
await pool.end();
