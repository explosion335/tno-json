import express, { Express } from "express";
import { jsonValidator } from "./routes";
import cors from "cors";
import { clientErrorHandler } from "./clientErrorHandler";

// Our app.ts file that starts up our application.
const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({
  extended: true
}))
app.use(cors());                              // Setting up cors
app.use("/validate", jsonValidator);          // Setting up the route to be used for validation
app.use(clientErrorHandler);

// Keep this endpoint in for health check purposes
app.get("/", (req, res) => {
  res.status(200).send();
});

export default app;