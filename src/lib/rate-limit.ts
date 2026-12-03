type Bucket = { count: number; resetAt: number };

const globalForLimit = globalThis as unknown as {
  giRateBuckets?: Map<string, Bucket>;
};

const buckets =
  globalForLimit.giRateBuckets ?? new Map<string, Bucket>();

if (process.env.NODE_ENV !== "production") {
  globalForLimit.giRateBuckets = buckets;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/**
 * Basic in-memory throttle. Returns true when the request is allowed.
 *
 * `limit` and `windowMs` may be supplied to use a different budget; the
 * public website forms keep the default of five requests per ten minutes.
 */
export function allowRequest(
  key: string,
  limit: number = MAX_PER_WINDOW,
  windowMs: number = WINDOW_MS,
): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (bucket.count >= limit) {
    return false;
  }

  bucket.count += 1;

  // Opportunistic cleanup so the map cannot grow without bound.
  if (buckets.size > 500) {
    for (const [existingKey, existingBucket] of buckets) {
      if (existingBucket.resetAt <= now) buckets.delete(existingKey);
    }
  }

  return true;
}

export function clientKey(request: Request, fallback: string): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    fallback;
  return ip || "unknown";
}
