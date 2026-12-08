import app from "./index.js";

const jwtSecret = process.env.JWT_SECRET ?? "";
if (jwtSecret.length < 32) {
  throw new Error(
    "JWT_SECRET doit être défini et faire au moins 32 caractères",
  );
}

const port = Number(process.env.PORT) || 3000;
app.listen(port, (error) => {
  if (error) {
    if (error.code === "EADDRINUSE") {
      console.error(
        `Le port ${port} est déjà utilisé, Arrêtez l'autre serveur ou changez de PORT dans .env`,
      );
    } else {
      console.error(
        `Impossible de démarrer sur le port ${port} : ${error.message}`,
      );
    }
    process.exit(1);
  }
  console.log(`Sonoma API prête sur http://localhost:${port}`);
});
