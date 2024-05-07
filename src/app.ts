import express, { Express, NextFunction, Request, Response } from "express";
import { jsonValidator } from "./routes";
import cors from "cors";
import { SyntaxValidatorOutputFactory } from "./outputFactories/SyntaxValidatorOutputFactory";

export interface SyntaxValidationError extends SyntaxError {
  type: string,
  body: string
}

//Our app.ts file that starts up our application.
const app: Express = express();

//Setting up express url encoding
app.use(
  express.urlencoded({
    extended: true,
  }),
);
app.use(express.json());                      //Setting up express JSON parsing
app.use(cors());                              //Setting up cors
app.use("/validate", jsonValidator);          //Setting up the route to be used for validation

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if(err instanceof SyntaxError) {
    if("body" in err && "type" in err && err.type == "entity.parse.failed") {
      res.write(new SyntaxValidatorOutputFactory().convert(false, err as SyntaxValidationError));
    }
  }
  next(err);
});

// Keep this endpoint in for health check purposes
app.get("/", (req: Request, res: Response) => {
  res.status(200).send();
});

export default app;
