import { Request, Response, Router } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/", (req, res) => {
  const { file, schemas, rules } = req.body;
  const controller = new AjvValidationController();
  const output = controller.validate(file,schemas,rules);

  //Compile validation results so we can show them to the user.
  res.json(output);
});

export default router;
