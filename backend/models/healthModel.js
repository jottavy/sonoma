// le seul endroit où il y a du SQL

import { pool } from "../server/db.js";

export async function pingDatabase() {
  await pool.query("SELECT");
}
