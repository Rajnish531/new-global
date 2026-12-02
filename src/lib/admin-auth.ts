import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "gi_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

function secret() {
  return (
    process.env.ADMIN_SESSION_SECRET ??
    (process.env.ADMIN_PASSWORD ? `fallback:${process.env.ADMIN_PASSWORD}` : null)
  );
}

function sign(value: string) {
  const key = secret();
  if (!key) return "";
  return createHmac("sha256", key).update(value).digest("hex");
}

/** Timing-safe string comparison that does not leak length. */
export function safeEqual(a: string, b: string) {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) {
    // Still perform a comparison so the timing does not depend on the mismatch.
    timingSafeEqual(bufferA, bufferA);
    return false;
  }
  return timingSafeEqual(bufferA, bufferB);
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function sessionToken() {
  const issuedAt = Date.now().toString(36);
  return `${issuedAt}.${sign(issuedAt)}`;
}

export function verifySessionToken(token: string | undefined) {
  if (!token) return false;
  const [issuedAt, signature] = token.split(".");
  if (!issuedAt || !signature) return false;

  const age = Date.now() - parseInt(issuedAt, 36);
  if (!Number.isFinite(age) || age < 0 || age > SESSION_MAX_AGE_SECONDS * 1000) {
    return false;
  }

  return safeEqual(signature, sign(issuedAt));
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE_NAME)?.value);
}

export const adminCookie = {
  name: COOKIE_NAME,
  maxAge: SESSION_MAX_AGE_SECONDS,
};
