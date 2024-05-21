import { NextFunction, Request, Response } from "express";

/**
 * Function that intercepts request body syntax errors
 * @param err The error
 * @param req The incoming Request
 * @param res Response object
 * @param next Next function in middleware
 * @returns The updated Response object or undefined
 */
export const clientErrorHandler = function(err: Error, req: Request, res: Response, next: NextFunction) {
  if(err instanceof SyntaxError) {
    return res.status(400).send({ status: 400, message: "Request body is not well formed", error: err.message});
  } else {
    next();
  }
}