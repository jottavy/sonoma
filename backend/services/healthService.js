// la logique métier. Ici : « si la base ne répond pas, c'est une erreur ... »

import { pingDatabase } from "../models/healthModel.js";
import { ErrorHttp } from "../errors.js";

export async function checkDatabase() {
  try {
    await pingDatabase();
  } catch {
    throw new ErrorHttp(503, "Base de données indisponible");
  }
}
