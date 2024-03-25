import { Request, Response, Router } from "express";
import { ValidationRequestAPIModel } from "../ApiModels/ValidationRequestAPIModel";
import { JsonSyntaxValidator } from "../Validators/JsonSyntaxValidator";

export const router = Router();

router.post('/', (req: Request<ValidationRequestAPIModel>, res: Response) => {
  const { file, schemas, rules } = req.body;

  console.log(req.body);
  console.log(file, schemas, rules);

  // Validate JSON syntax
  if (!JsonSyntaxValidator.validateJsonSyntax(file) ||
      !schemas.every((schema: string) => JsonSyntaxValidator.validateJsonSyntax(schema)) ||
      !rules.every((rule: string) => JsonSyntaxValidator.validateJsonSyntax(rule))) {
    return res.status(400).send("Request body is not well formed");
  }

  // Proceed with further processing

  res.send("Endpoint working as expected");
});

router.get('/', (req: Request, res: Response) => {
  res.send('This is jsonValidator.ts');
});

export default router;
