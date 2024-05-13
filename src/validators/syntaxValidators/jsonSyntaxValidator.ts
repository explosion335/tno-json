import { ValidationResult } from "../../models/validationResult";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";
/*
 * A class that will represent the validation of the syntax. This class will tell us whether a json is syntactically valid or not.
 * If not it will return the details of why said json failed such as the exact postion of where the mistake is located.
*/
export class jsonSyntaxValidator implements SyntaxValidator {
  validateSyntax(
    obj: string,
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult {
    try {
      JSON.parse(obj); // Do the validation
      return outputFactory // Use the factory to return that the file is valid.
        ? outputFactory.convert(true, null)
        : { isValid: true };
    } catch(e) {
      return outputFactory
        ? outputFactory.convert(false, { // Use the factory to return that the file is not valid while locating the postion of the mistake.
            error: e,
            json: obj,
          } as jsonSyntaxValidatorData)
        : { isValid: false, errors: [e.message] };
    }
  }
}
/*
 * Interface for standrizing the way the error details are formed and returned.
*/
export interface jsonSyntaxValidatorData {
  error: Error;
  json: string;
}
