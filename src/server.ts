import app from "./app";
import dotenv from "dotenv";

// A server.ts file that sets the port for the application to run on.

dotenv.config();

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
