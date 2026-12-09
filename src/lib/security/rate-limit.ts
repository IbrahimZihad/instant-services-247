/**
 * In-memory fixed-window rate limiter.
 *
 * This is deliberately dependency-free and suitable for a single Node instance.
 * In a multi-instance deployment, back `consume()` with Redis or a MySQL table
 * so limits are shared. The login lockout is additionally persisted on the
 * admin_users row, which works across instances.
 */

type Entry = { count: number; resetAt: number };

const buckets = new Map<string, Entry>();
const MAX_BUCKETS = 10_000;
const SWEEP_INTERVAL_MS = 10 * 60 * 1000;
let lastSweep = 0;

export type RateLimitResult = {
  ok: boolean;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
};

export function consume(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): RateLimitResult {
  if (now - lastSweep > SWEEP_INTERVAL_MS || buckets.size > MAX_BUCKETS) {
    for (const [bucketKey, entry] of buckets) {
      if (entry.resetAt <= now) buckets.delete(bucketKey);
    }
    lastSweep = now;
    if (buckets.size > MAX_BUCKETS) {
      // Fail closed rather than grow without bound.
      buckets.clear();
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return {
      ok: true,
      remaining: limit - 1,
      resetAt,
      retryAfterSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (existing.count >= limit) {
    return {
      ok: false,
      remaining: 0,
      resetAt: existing.resetAt,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((existing.resetAt - now) / 1000),
      ),
    };
  }

  existing.count += 1;
  return {
    ok: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export function reset(key: string) {
  buckets.delete(key);
}
