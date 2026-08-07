

import type {
  Request,
  Response,
  NextFunction,
} from "express";
import { sendResponse } from "../../utils/sendResponse";
import { StatusCodes } from "http-status-codes";
import * as IssueService from "./issue.service";

export const createIssue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
     try {

    const reporterId = req.user!.id;

    const result =
      await IssueService.createIssue(
        req.body,
        reporterId
      );

    sendResponse(
      res,
      StatusCodes.CREATED,
      {
        success: true,
        message: "Issue created successfully",
        data: result,
      }
    );

  } catch (error) {

    next(error);

  }
};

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