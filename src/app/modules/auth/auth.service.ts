import type { SafeUser } from "../../utils/user.types";
import bcrypt from "bcryptjs";
import { sql } from "../../../db";
import type { SignupPayload } from "./auth.interface";

const SALT_ROUNDS = 10;

export const signup = async (
  payload: SignupPayload
): Promise<SafeUser> => {
  const { name, email, password, role } = payload;

  const existingUser = await sql`
    SELECT id
    FROM users
    WHERE email = ${email};
  `;

  if (existingUser.length > 0) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const result = await sql`
    INSERT INTO users (
      name,
      email,
      password,
      role
    )
    VALUES (
      ${name},
      ${email},
      ${hashedPassword},
      ${role}
    )
    RETURNING
      id,
      name,
      email,
      role,
      created_at,
      updated_at;
  `;

  const user = result[0] as SafeUser | undefined;

  if (!user) {
    throw new Error("User creation failed");
  }

  return user;
};