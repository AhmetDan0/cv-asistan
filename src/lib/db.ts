import { Pool } from "pg";

declare global {
  var __cvPool: Pool | undefined;
  var __cvSchemaReady: Promise<void> | undefined;
}

/**
 * Returns the shared connection pool, or null when DATABASE_URL is not set.
 * The site still works without a database: content falls back to the seed file
 * and the cache / rate limiting fall back to process memory.
 */
export function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (!globalThis.__cvPool) {
    globalThis.__cvPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });
  }

  return globalThis.__cvPool;
}

/** Creates the small schema on first use. Safe to call on every request. */
export async function ensureSchema(): Promise<boolean> {
  const pool = getPool();
  if (!pool) return false;

  if (!globalThis.__cvSchemaReady) {
    globalThis.__cvSchemaReady = (async () => {
      await pool.query(`
        create table if not exists cv_document (
          id text primary key,
          data jsonb not null,
          updated_at timestamptz not null default now()
        );

        create table if not exists chat_cache (
          cache_key text primary key,
          answer text not null,
          created_at timestamptz not null default now()
        );

        create index if not exists chat_cache_created_at_idx
          on chat_cache (created_at);

        create table if not exists rate_limit (
          bucket text primary key,
          hits integer not null default 0,
          expires_at timestamptz not null
        );
      `);
    })().catch((error) => {
      globalThis.__cvSchemaReady = undefined;
      throw error;
    });
  }

  await globalThis.__cvSchemaReady;
  return true;
}
