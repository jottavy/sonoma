import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "../server/db.js";

const migrationsDir = path.join(import.meta.dirname, "..", "migrations");

async function migrate() {
  console.log(`Base : ${process.env.DB_DATABASE}`);
  await pool.query(`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    filename TEXT PRIMARY KEY,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`);

  const files = (await readdir(migrationsDir))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  const { rows } = await pool.query("SELECT filename FROM schema_migrations");
  const applied = new Set(rows.map((row) => row.filename));
  const pending = files.filter((file) => !applied.has(file));

  for (const file of pending) {
    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(sql);
      await client.query(
        "INSERT INTO schema_migrations (filename) VALUES ($1)",
        [file],
      );
      await client.query("COMMIT");
      console.log(`Appliquée : ${file}`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw new Error(`Échec de ${file} : ${error.message}`);
    } finally {
      client.release();
    }
  }

  console.log(
    pending.length === 0
      ? "Rien à faire."
      : `${pending.length} migration(s) appliquée(s).`,
  );
}

try {
  await migrate();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
