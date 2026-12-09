import express from "express";
import cookieParser from "cookie-parser";
import { errorsManagement } from "../middlewares/errorsManagement.js";
import { ErrorHttp } from "../errors.js";
import router from "../routes/index.js";

const app = express();

app.disable("x-powered-by");

app.use(express.json());
app.use(cookieParser());

app.use("/api", router);
app.use((req, res, next) => next(new ErrorHttp(404, "Route introuvable")));
app.use(errorsManagement);

export default app;
