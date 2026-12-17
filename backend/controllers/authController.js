import {
  registerUser,
  loginUser,
  getProfile,
} from "../services/authService.js";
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
    errors.email = "Cette adresse e-mail n'est pas valide.";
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

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  const errors = {};

  if (typeof email !== "string" || email.trim() === "") {
    errors.email = "Cette adresse e-mail n'est pas valide.";
  }
  if (typeof password !== "string" || password === "") {
    errors.password = "Mot de passe requis.";
  }
  if (Object.keys(errors).length > 0) {
    throw new ErrorHttp(400, "Données invalides.", errors);
  }

  const { user, token } = await loginUser({ email, password });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 2 * 60 * 60 * 1000,
  });

  return res.json({ user });
}

export async function myProfile(req, res) {
  const user = await getProfile(req.user.id);
  return res.json({ user });
}

export function logout(req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return res.sendStatus(204);
}
