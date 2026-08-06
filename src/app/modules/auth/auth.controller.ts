import type { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

import * as AuthService from "./auth.service";

import { sendResponse } from '../../utils/sendResponse';


export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await AuthService.signup(req.body);

    sendResponse(res, StatusCodes.CREATED, {
      success: true,
      message: "User registered successfully",
      data: result,
     
    });
    
  } catch (error) {
    next(error);
  }
};


// login part 

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result =
      await AuthService.login(req.body);

    sendResponse(
      res,
      StatusCodes.OK,
      {
        success: true,
        message: "Login successful",
        data: result,
      }
    );
  } catch (error) {
    next(error);
  }
};