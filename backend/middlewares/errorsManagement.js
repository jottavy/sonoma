import { ErrorHttp } from "../errors.js";

export function errorsManagement(err, req, res, next) {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof ErrorHttp) {
    const body = { message: err.message };
    if (err.details) body.errors = err.details;
    return res.status(err.status).json(body);
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "JSON invalide" });
  }

  if (err.status === 413) {
    return res.status(413).json({ message: "Requête trop volumineuse" });
  }

  if (err.expose && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: "Requête invalide" });
  }

  console.error(err);
  return res.status(500).json({ message: "Erreur interne serveur" });
}
