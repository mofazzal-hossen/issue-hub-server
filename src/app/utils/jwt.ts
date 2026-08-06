import jwt from "jsonwebtoken";
import config from "../../config";
import type { JwtPayload } from "../modules/auth/auth.interface";


export const generateToken = (
  payload: JwtPayload
): string => {
  return jwt.sign(payload, config.jwt_secret, {
    expiresIn: "7d",
  });
};

export const verifyToken = (
  token: string
): JwtPayload => {
  return jwt.verify(
    token,
    config.jwt_secret
  ) as JwtPayload;
};




