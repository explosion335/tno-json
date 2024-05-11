import { Router } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/", async (req, res) => {
  const { file, schemas, rules } = req.body;
  const controller = new AjvValidationController();
  let output = new Object();
  const timer = setInterval(function () {
    output = controller.validate(file, schemas, rules);
    clearInterval(timer);
  }, 10000);
  setTimeout(function (output: object) {
    if (output === undefined) {
      clearInterval(timer);
      console.log("timed out");
    }
  }, 30);

  //Compile validation results so we can show them to the user.
  res.json(output);
});

export default router;
