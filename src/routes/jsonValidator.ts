import { Router } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

const controller = new AjvValidationController();

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/", (req, res) => {
  const output = controller.validate(req.body);

  //Compile validation results so we can show them to the user.
  res.json(output);
});

export default router;
