import { createHash } from "node:crypto";

import { ensureSchema, getPool } from "@/lib/db";

const TTL_MS = 24 * 60 * 60 * 1000;

const memoryCache = new Map<string, { answer: string; createdAt: number }>();

export function buildCacheKey(locale: string, message: string): string {
  const normalized = message.trim().toLowerCase().replace(/\s+/g, " ");
  return createHash("sha256").update(`${locale}:${normalized}`).digest("hex");
}

export async function readCache(key: string): Promise<string | null> {
  try {
    if (await ensureSchema()) {
      const pool = getPool()!;
      const { rows } = await pool.query<{ answer: string; created_at: Date }>(
        "select answer, created_at from chat_cache where cache_key = $1",
        [key],
      );

      const row = rows[0];
      if (row && Date.now() - row.created_at.getTime() < TTL_MS) {
        return row.answer;
      }
      return null;
    }
  } catch (error) {
    console.error("[cache] read failed", error);
  }

  const cached = memoryCache.get(key);
  if (cached && Date.now() - cached.createdAt < TTL_MS) return cached.answer;
  return null;
}

export async function writeCache(key: string, answer: string): Promise<void> {
  try {
    if (await ensureSchema()) {
      const pool = getPool()!;
      await pool.query(
        `insert into chat_cache (cache_key, answer, created_at) values ($1, $2, now())
         on conflict (cache_key) do update set answer = excluded.answer, created_at = now()`,
        [key, answer],
      );
      return;
    }
  } catch (error) {
    console.error("[cache] write failed", error);
  }

  memoryCache.set(key, { answer, createdAt: Date.now() });
}
