// recevoir la requête, appeler le service, formuler la réponse

import { checkDatabase, fetchDatabaseTime } from "../services/healthService.js";

export async function getDatabaseHealth(req, res) {
  await checkDatabase();
  return res.json({ status: "ok", database: "ok" });
}

export async function getDatabaseTime(req, res) {
  const time = await fetchDatabaseTime();
  return res.json({ databaseTime: time });
}
