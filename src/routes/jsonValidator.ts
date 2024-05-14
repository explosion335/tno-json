import { Router, Request, Response } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";
import { check, validationResult } from "express-validator";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/",
  [
    check("file").exists().trim().escape(),
    check("schemas").exists().trim().escape(),
    check("rules").exists().trim().escape(),
  ],
  async (req: Request, res: Response) => {
    // Extracts errors from the request
    const errors = validationResult(req);
    // If error exist, return status 400
    if (!errors.isEmpty()) {
      res.status(400);
      res.set("Content-Type", "text/plain");
      return res.send("files, schemas, and rules are required.");
    }

    const { file, schemas, rules } = req.body;
    const controller = new AjvValidationController();
    const output = controller.validate(file, schemas, rules);

    //Compile validation results so we can show them to the user.
    res.json(output);
  });

export default router;
