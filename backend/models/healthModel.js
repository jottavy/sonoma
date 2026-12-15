// le seul endroit où il y a du SQL

import { pool } from "../server/db.js";

export async function pingDatabase() {
  await pool.query("SELECT");
};

export async function selectDatabaseTime() {
  const result = await pool.query("SELECT NOW() AS now");
  return result.rows[0].now;
};
