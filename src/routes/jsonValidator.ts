import { Router, Request, Response } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";
import { check, validationResult } from "express-validator";

// The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

// Sanitize against prototype pollution
const cleaner = (key: string, value: any): any => key === "__proto__" ? undefined : value;

// Receive the POST request, separate the files to be validated, the schemas,
// and the business rules so we can pass them separately where necessary.
router.post("/",
  [
    check("file").exists(),
    check("schemas").isArray().exists(),
    check("rules").isArray(),             // `rules` are not mandatory
  ],
  async (req: Request, res: Response) => {
    // Extract errors from the request
    const errors = validationResult(req);
    // If errors exist, return status 400
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { file, schemas, rules } = req.body;

    // Parse and sanitize the raw input strings
    const sanitizedFile = JSON.parse(file, cleaner);
    const sanitizedSchemas = schemas.map((schema: string) => JSON.parse(schema, cleaner));
    const sanitizedRules = rules.map((rule: string) => JSON.parse(rule, cleaner));

    // Pass the sanitized input strings to the AjvValidationController
    const controller = new AjvValidationController();
    const output = controller.validate(sanitizedFile, sanitizedSchemas, sanitizedRules);

    // Compile validation results so we can show them to the user.
    res.json(output);
  });

export default router;
