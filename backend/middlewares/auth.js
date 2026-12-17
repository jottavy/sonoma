import jwt from "jsonwebtoken";
import { ErrorHttp } from "../errors.js";

export function auth(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    throw new ErrorHttp(401, "Authentification requise.");
  }
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    throw new ErrorHttp(401, "Ta session a expirée. Reconnecte-toi.");
  }
  req.user = { id: payload.sub };
  next();
}
