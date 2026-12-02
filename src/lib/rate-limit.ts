import { ensureSchema, getPool } from "@/lib/db";

/** Requests allowed per visitor inside the window. */
const LIMIT = 12;
const WINDOW_MS = 10 * 60 * 1000;

const memoryBuckets = new Map<string, { hits: number; expiresAt: number }>();

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  limit: number;
};

export async function hitRateLimit(bucket: string): Promise<RateLimitResult> {
  try {
    if (await ensureSchema()) {
      const pool = getPool()!;
      const { rows } = await pool.query<{ hits: number }>(
        `insert into rate_limit (bucket, hits, expires_at)
         values ($1, 1, now() + $2::interval)
         on conflict (bucket) do update set
           hits = case when rate_limit.expires_at < now() then 1 else rate_limit.hits + 1 end,
           expires_at = case when rate_limit.expires_at < now() then now() + $2::interval else rate_limit.expires_at end
         returning hits`,
        [bucket, `${WINDOW_MS / 1000} seconds`],
      );

      const hits = rows[0]?.hits ?? 1;
      return { allowed: hits <= LIMIT, remaining: Math.max(0, LIMIT - hits), limit: LIMIT };
    }
  } catch (error) {
    console.error("[rate-limit] database failed, using memory", error);
  }

  const now = Date.now();
  const current = memoryBuckets.get(bucket);

  if (!current || current.expiresAt < now) {
    memoryBuckets.set(bucket, { hits: 1, expiresAt: now + WINDOW_MS });
    return { allowed: true, remaining: LIMIT - 1, limit: LIMIT };
  }

  current.hits += 1;
  return {
    allowed: current.hits <= LIMIT,
    remaining: Math.max(0, LIMIT - current.hits),
    limit: LIMIT,
  };
}
