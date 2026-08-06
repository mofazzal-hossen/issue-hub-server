// import bcrypt from "bcrypt";
// import { sql } from "../../../db/db";

import bcrypt from "bcryptjs";
import { sql } from "../../../db";
import type { SignupPayload } from "./auth.interface";

const SALT_ROUNDS = 10;

export const signup = async (payload: SignupPayload) => {
  const { name, email, password, role } = payload;

  // 1. Check email already exists
  const existingUser = await sql`
    SELECT id
    FROM users
    WHERE email = ${email};
  `;

  if (existingUser.length > 0) {
    throw new Error("Email already exists");
  }

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // 3. Insert user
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

  // 4. Return created user
  return result[0];
};