import { Router } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

function timeoutAlert(output: object) {
  if (Object.keys(output).values === null) {
    //TODO: make a proper timeout alert
    console.log("timeout");
  }
}

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/", (req, res) => {
  const { file, schemas, rules } = req.body;
  const controller = new AjvValidationController();
  let output = new Object();
  setTimeout(timeoutAlert, 30, output);
  output = controller.validate(file, schemas, rules);

  //Compile validation results so we can show them to the user.
  res.json(output);
});

export default router;
