import { ValidationResult } from "../../models/validationResult";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";

export class jsonSyntaxValidator implements SyntaxValidator {
  validateSyntax(
    obj: string,
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult {
    try {
      JSON.parse(obj);
      return outputFactory
        ? outputFactory.convert(true, null)
        : { isValid: true };
    } catch (e) {
      return outputFactory
        ? outputFactory.convert(false, {
            error: e,
            json: obj,
          } as jsonSyntaxValidatorData)
        : { isValid: false, errors: [e.message] };
    }
  }
}

export interface jsonSyntaxValidatorData {
  error: Error;
  json: string;
}
