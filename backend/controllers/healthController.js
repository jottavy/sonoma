// recevoir la requête, appeler le service, formuler la réponse

import { checkDatabase } from "../services/healthService.js";

export async function getDatabaseHealth(req, res) {
  await checkDatabase();
  return res.json({ status: "ok", database: "ok" });
}
