import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";


export class AjvValidationController implements ValidatorController{
  validate(file: object, schemas: object[], rules: object[]): object{
    //ValidateSyntax
    const semanticValidator  = new AjvSemanticValidator();
    const resultSemantics = semanticValidator.validateSemantics(file, schemas, null);
    //Validate buisness when needed;
    return resultSemantics;
  }
}