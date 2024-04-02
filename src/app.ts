import express, { Express, Request, Response } from "express";
import { jsonValidator } from "./routes";

const app: Express = express();
const cors = require("cors");

app.use(
  express.urlencoded({
    extended: true,
  }),
);
app.use(express.json());
app.use(cors());
app.use("/validate", jsonValidator);

// Keep this endpoint in for health check purposes
app.get("/", (req: Request, res: Response) => {
  res.status(200).send();
});

export default app;
