import { cvSchema, seedCv, type CvData } from "@/lib/cv";
import { ensureSchema, getPool } from "@/lib/db";

let memoryCv: CvData | null = null;

/**
 * Reads the CV document. Falls back to the bundled seed file when the database
 * is missing, empty, or unreachable so the public site never breaks.
 */
export async function getCv(): Promise<CvData> {
  try {
    if (await ensureSchema()) {
      const pool = getPool()!;

      const existing = await pool.query<{ data: unknown }>(
        "select data from cv_document where id = 'main'",
      );

      if (existing.rows[0]?.data) {
        const parsed = cvSchema.safeParse(existing.rows[0].data);
        if (parsed.success) return parsed.data;
        console.error("[cv] stored document is invalid, falling back to seed");
      }

      const inserted = await pool.query<{ data: unknown }>(
        `insert into cv_document (id, data) values ('main', $1::jsonb)
         on conflict (id) do nothing
         returning data`,
        [JSON.stringify(seedCv)],
      );

      if (inserted.rows[0]?.data) {
        return cvSchema.parse(inserted.rows[0].data);
      }
    }
  } catch (error) {
    console.error("[cv] database read failed, serving seed content", error);
  }

  return memoryCv ?? seedCv;
}

/** Validates and persists the CV document. Requires a database. */
export async function saveCv(input: unknown): Promise<CvData> {
  const data = cvSchema.parse(input);

  if (!(await ensureSchema())) {
    throw new Error(
      "DATABASE_URL tanımlı değil. Kaydetmek için bir Postgres bağlantısı gerekiyor.",
    );
  }

  const pool = getPool()!;
  await pool.query(
    `insert into cv_document (id, data, updated_at) values ('main', $1::jsonb, now())
     on conflict (id) do update set data = excluded.data, updated_at = now()`,
    [JSON.stringify(data)],
  );

  memoryCv = data;
  return data;
}
