

import type {
  Request,
  Response,
  NextFunction,
} from "express";

export const createIssue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {};

export const getAllIssues = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {};

export const getSingleIssue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {};

export const updateIssue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {};

export const deleteIssue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {};