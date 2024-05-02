import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";


export class AjvValidationController implements ValidatorController{
  validate(file: unknown, schemas: unknown[], rules: unknown[]): object{
    //ValidateSyntax
    const semanticValidator  = new AjvSemanticValidator();
    const resultSemantics = semanticValidator.validateSemantics(file, schemas, null);
    //Validate buisness when needed;
    return resultSemantics;
  }
}