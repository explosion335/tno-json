import { Router, Request, Response } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";
import { check, validationResult } from "express-validator";

export const router = Router();

router.post(
  "/",
  [
    check("file").exists().trim().escape(),
    check("schemas").exists().trim().escape(),
    check("rules").exists().trim().escape(),
  ],
  (req: Request, res: Response) => {
    const errors = validationResult(req);
    // If error exist, return a status 400
    if (!errors.isEmpty()) {
      res.status(400);
      res.set("Content-Type", "text/plain");
      return res.send("files, schemas, and rules are required.");
    }

    const { file, schemas, rules } = req.body;

    const controller = new AjvValidationController();
    const output = controller.validate(file, schemas, rules);

    res.json(output);
  },
);

export default router;
