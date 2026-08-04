

export type UserRole = "contributor" | "maintainer";

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface JwtPayload {
  id: number;
  name: string;
  role: UserRole;
}