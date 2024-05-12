import { Router, Request, Response } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";
import { body, validationResult } from 'express-validator';

export const router = Router();

router.post(
  "/",
  [
    body('file').notEmpty().trim().escape(),
    body('schemas').notEmpty().trim().escape(),
    body('rules').notEmpty().trim().escape()
  ],
  (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { file, schemas, rules } = req.body;

    const controller = new AjvValidationController();
    const output = controller.validate(file, schemas, rules);

    res.json(output);
  }
);

export default router;
