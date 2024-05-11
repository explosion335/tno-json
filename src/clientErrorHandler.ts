import { NextFunction, Request, Response } from "express";

export const clientErrorHandler = function(err: Error, req: Request, res: Response, next: NextFunction) {
  if(err instanceof SyntaxError) {
    res.status(400).send({ status: res.statusCode, message: "Request body is not well formed", error: err.message});
  } else {
    next();
  }
}