import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import { defaultValidator } from "./validator/defaultValidator";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;
const validator = new defaultValidator();

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
});

app.get("/validate", (req: Request, res: Response) => {
  validator.validate(JSON.parse('{"Number": 9}'), JSON.parse('{"type": "object","properties": {"Number": {"type": "number","minimum": 10}},"required": ["Number"]}'))
  res.send("In development");
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});