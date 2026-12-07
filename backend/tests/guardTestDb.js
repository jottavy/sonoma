// À importer en première ligne de chaque futur test d'intégration : import './guardTestDb.js';

const db = process.env.DB_DATABASE ?? "";

if (!db.endsWith("_test")) {
  throw new Error(
    `Refus : DB_DATABASE="${db}" ne finit pas par _test. ` +
      "Un test ne doit jamais toucher la base de dev.",
  );
}
