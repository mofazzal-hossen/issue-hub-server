import type {
  NextFunction,
  Request,
  Response,
} from "express";

import { StatusCodes } from "http-status-codes";

import { verifyToken } from "../utils/jwt";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {

  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: "Authorization token is required",
      });

      return;
    }

    const decoded = verifyToken(authHeader);

    req.user = decoded;

    next();

  } catch {

    res.status(StatusCodes.UNAUTHORIZED).json({
      success: false,
      message: "Invalid or expired token",
    });

  }

};