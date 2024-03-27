import express, { Express, Request, Response } from "express";
import {jsonValidator} from "./routes";

const app: Express = express();
const cors = require('cors');

app.use(express.urlencoded({
  extended: true
}));
app.use(express.json());
app.use(cors());
app.use("/validate", jsonValidator);

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
  res.status(200);
});

export default app;