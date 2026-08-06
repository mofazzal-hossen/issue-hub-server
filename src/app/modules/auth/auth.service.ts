import type { SafeUser } from "../../utils/user.types";
import bcrypt from "bcryptjs";
import { sql } from "../../../db";
import type { LoginPayload, LoginResponse, SignupPayload } from "./auth.interface";
import { generateToken } from "../../utils/jwt";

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




/* ---------------- LOGIN ---------------- */

export const login = async (
  payload: LoginPayload
): Promise<LoginResponse> => {

  const { email, password } = payload;

  const result = await sql`
    SELECT *
    FROM users
    WHERE email = ${email};
  `;

  if (result.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result[0];

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordMatched =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isPasswordMatched) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken({
    id: user.id,
    name: user.name,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at,
    },
  };
};