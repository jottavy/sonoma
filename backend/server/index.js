import express from "express";
import cookieParser from "cookie-parser";
import { errorsManagement } from "../middlewares/errorsManagement.js";
import { ErrorHttp } from "../errors.js";

const app = express();

app.disable("x-powered-by");

app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Les routes seront ajoutées ICI, avant le middleware d'erreurs.
app.use((req, res, next) => next(new ErrorHttp(404, "Route introuvable")));
app.use(errorsManagement);

export default app;
