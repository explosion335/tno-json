import { Router } from "express";
import { AjvValidationController } from "../validators/validatorController/ajvValidationController";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

function timeoutAlert() {
  throw "timeout";
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/", async (req, res) => {
  const { file, schemas, rules } = req.body;
  const controller = new AjvValidationController();
  let output = new Object();
  try {
    const timer = setTimeout(timeoutAlert, 30);
    await sleep(500);
    output = controller.validate(file, schemas, rules);
    clearTimeout(timer);
  } catch (e: unknown) {
    output = "Timeout";
  }

  //Compile validation results so we can show them to the user.
  res.json(output);
});

export default router;
