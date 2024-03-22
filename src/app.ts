import express, { Express, Request, Response } from "express";
import { defaultValidator } from "./validator/defaultValidator";

const app: Express = express();
const validator = new defaultValidator();

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
  res.status(200);
});

app.get("/validate", (req: Request, res: Response) => {
  validator.validate(JSON.parse('{"Number": 9}'), JSON.parse('{"type": "object","properties": {"Number": {"type": "number","minimum": 10}},"required": ["Number"]}'))
  res.send("In development");
});


export default app;