import app from "./index.js";

const jwtSecret = process.env.JWT_SECRET ?? "";
if (jwtSecret.length < 32) {
  throw new Error(
    "JWT_SECRET doit être défini et faire au moins 32 caractères",
  );
}

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`Sonoma API prête sur http://localhost:${port}`);
});
