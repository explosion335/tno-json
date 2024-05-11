import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";
import { SemanticValidatorOutputFactory } from "../../outputFactories/SemanticValidatorOutputFactory";

export class AjvValidationController implements ValidatorController {
  validate(file: object, schemas: object[], rules: object[]): object {
    const resultSemantics = new AjvSemanticValidator().validateSemantics(
      file,
      schemas,
      new SemanticValidatorOutputFactory(),
    );
    //Validate buisness when needed;
    return resultSemantics;
  }
}
