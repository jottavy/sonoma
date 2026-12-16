import bcrypt from "bcrypt";
import { findUserByEmail, createUser } from "../models/userModel.js";
import { ErrorHttp } from "../errors.js";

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
