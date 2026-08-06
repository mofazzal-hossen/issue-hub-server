
// import type { Response } from "express";

// export function sendResponse<T>(
//     res:Response,
//     {message, data , error}:

// {message:unknown; data?:T; error?:boolean },

// status= 200,

// ): void{
//     res.status(status).json({
//         success: error? false: true,
//         message: message,
//         data: error? undefined:data,
//     })
// }


// import { Response } from "express";
import type { Response } from "express";

interface ResponseData<T> {
  success: boolean;
  message: string;
  data?: T;
}

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  payload: ResponseData<T>
): void => {
  res.status(statusCode).json(payload);
};