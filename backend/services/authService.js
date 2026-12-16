import bcrypt from "bcrypt";
import {
  findUserByEmail,
  createUser,
  findUserById,
} from "../models/userModel.js";
import { ErrorHttp } from "../errors.js";
import jwt from "jsonwebtoken";

export async function registerUser({ username, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await findUserByEmail(normalizedEmail);
  if (existingUser) {
    throw new ErrorHttp(409, "Cet e-mail est déjà utilisé.");
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({
    username,
    email: normalizedEmail,
    passwordHash,
  });
  return { id: user.id, username: user.username, email: user.email };
}

export async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    throw new ErrorHttp(401, "E-mail ou mot de passe incorrect.");
  }
  const passwordIsValid = await bcrypt.compare(password, user.password_hash);
  if (!passwordIsValid) {
    throw new ErrorHttp(401, "E-mail ou mot de passe incorrect.");
  }
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    expiresIn: "2h",
  });

  return {
    user: { id: user.id, username: user.username, email: user.email },
    token,
  };
}

export async function getProfile(userId) {
  const user = await findUserById(userId);
  if (!user) {
    throw new ErrorHttp(401, "Authentification requise.");
  }
  return user;
}
