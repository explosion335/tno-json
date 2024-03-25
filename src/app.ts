import express, { Express, Request, Response } from "express";
import {jsonValidator} from "./routes";
import dotenv from "dotenv";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({
  extended: true
}));
// app.use(express.json());

app.use('/validate', jsonValidator);

app.get('/', (req: Request, res: Response) => {
  res.send('This is app.ts');
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});