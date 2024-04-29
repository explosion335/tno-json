import express, { Express, Request, Response } from "express";
import { jsonValidator } from "./routes";
import cors from "cors";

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

// Keep this endpoint in for health check purposes
app.get("/", (req: Request, res: Response) => {
  res.status(200).send();
});

export default app;
