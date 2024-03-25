import express, { Express, Request, Response } from "express";
import {jsonValidator} from "./routes";

import dotenv from "dotenv";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({
  extended: true
}));

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
  res.status(200);
});


export default app;