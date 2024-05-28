import { Router, Request, Response } from "express";
import { AjvValidationController } from "../validators/validatorControllers/ajvValidationController";
import { check, validationResult } from "express-validator";

export const router = Router();

/**
 * API endpoint for receiving and processing
 * JSON validation requests
 */
router.post(
  "/",
  [
    check("file").exists(),
    check("schemas").isArray().exists(),
    check("rules").isArray(), // `rules` are not mandatory
  ],
  async (req: Request, res: Response) => {
    // Extracts errors from the request
    const errors = validationResult(req);
    // If errors exist, return status 400
    if (!errors.isEmpty()) {
      res.status(400);
      res.set("Content-Type", "text/plain");
      return res.send("files, schemas, and rules are required.");
    }

    const { file, schemas, rules } = req.body;
    const controller = new AjvValidationController(); // Create validation controller
    const output = controller.validate(file, schemas, rules); // Validate JSON validation request

    res.status(controller.getStatusCode()); // Use status code from controller
    res.json(output); // Send validation output (excluding status code)
  },
);

export default router;
