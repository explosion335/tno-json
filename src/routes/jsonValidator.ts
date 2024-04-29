import { Request, Response, Router } from "express";
import { ValidationRequestAPIModel } from "../ApiModels/ValidationRequestAPIModel";
import { JsonSyntaxValidator } from "../validator/jsonSyntaxValidator";
import { ajvValidator } from "../validator/ajvValidator";

//The route we use to receive and handle the POST requests for validating JSON
export const router = Router();

const ajv = new ajvValidator();

//receive the POST request, separate the files to be validated, the schemas,
//and the business rules so we can pass them separately where necessary.
router.post("/", (req: Request<ValidationRequestAPIModel>, res: Response) => {
  const { file, schemas, rules } = req.body;

  // Validate JSON syntax.
  if (
    !JsonSyntaxValidator.validateJsonSyntax(file) ||
    !schemas.every((schema: string) =>
      JsonSyntaxValidator.validateJsonSyntax(schema),
    ) ||
    !rules.every((rule: string) => JsonSyntaxValidator.validateJsonSyntax(rule))
  ) {
    return res.status(400).send("Request body is not well formed");
  }

  //Validate JSON against schemas.
  const resultSchemas: JSON[] = [];
  schemas.forEach((schema: JSON) => {
    resultSchemas.push(ajv.validate(file, schema));
  });
  //Validate JSON against business rules.
  const resultRules: JSON[] = [];
  rules.forEach((schema: JSON) => {
    resultRules.push(ajv.validate(file, schema));
  });

  //Compile validation results so we can show them to the user.
  res.json({
    schemas: resultSchemas,
    rules: resultRules,
  });
});

export default router;
