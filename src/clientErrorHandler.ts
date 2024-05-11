import { NextFunction, Request, Response } from "express";

/*
 * A handler that will send an error 400 if the request itself is not well formed (ex: The request does not contain objects)
 */
export const clientErrorHandler = function(err: Error, req: Request, res: Response, next: NextFunction) {
  if(err instanceof SyntaxError) {
    res.status(400).send({ status: res.statusCode, message: "Request body is not well formed", error: err.message});
  } else {
    next();
  }
}