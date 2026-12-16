import { registerUser } from "../services/authService.js";
import { ErrorHttp } from "../errors.js";

export async function register(req, res) {
  const { username, email, password } = req.body ?? {};
  const errors = {};

  if (typeof username !== "string" || !/^[A-Za-z0-9_-]{3,20}$/.test(username)) {
    errors.username =
      "Pseudo non valide : 3 à 20 caractères, avec des lettres, des chiffres, des tirets et des underscores.";
  }

  if (
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    errors.email = "Adresse e-mail non valide.";
  }

  if (typeof password !== "string") {
    errors.password =
      "Mot de passe trop faible : 8 caractères minimum, avec une majuscule, un chiffre et un caractère spécial.";
  } else if (Buffer.byteLength(password) > 72) {
    errors.password = "Mot de passe trop long : 72 caractères maximum.";
  } else if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/\d/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    errors.password =
      "Mot de passe trop faible : 8 caractères minimum, avec une majuscule, un chiffre et un caractère spécial.";
  }

  if (Object.keys(errors).length > 0) {
    throw new ErrorHttp(400, "Données invalides.", errors);
  }

  const user = await registerUser({ username, email, password });
  return res.status(201).json({ user });
}
