// Import Request from express
import { Request, Router } from "express";

// Import ValdationRequstAPIModel from the appropriate directory
import { ValdationRequstAPIModel } from "../ApiModels/ValdationRequstAPIModel";
export const router = Router();

router.post('/', (req: Request<ValdationRequstAPIModel>, res) => {
  const {file, schemas, rules} = req.body;
  try {
    JSON.parse(file);
    schemas.forEach((schema: string) => JSON.parse(schema));
    rules.forEach((rule: string) => JSON.parse(rule));
  } catch (error) {
    return res.status(400).send("Request body is not well formed");
  }
  // Turn into model
  // validation step
  // send answer back if all went to plan
  res.send("Enpoint working as expected/");
});