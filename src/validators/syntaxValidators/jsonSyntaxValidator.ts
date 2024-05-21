import { ValidationResult } from "../../Models/validationResult";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";

/**
 * Class JsonSyntaxValidator
 * 
 * Validates whether the stringified object
 * is of a valid JSON string.
 */
export class JsonSyntaxValidator implements SyntaxValidator {
  validateSyntax(
    obj: string,
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult {
    try {
      JSON.parse(obj); // Try parsing it into an object
      return outputFactory
        ? outputFactory.convert(true, null)
        : { isValid: true };
    } catch (e) {     // Catch and pass error to output factory or return error
      return outputFactory
        ? outputFactory.convert(false, {
            error: e,
            json: obj,
          } as JsonSyntaxValidatorData)
        : { isValid: false, errors: [e.message] };
    }
  }
}

/**
 * Interface for the type of object is passed to an output factory
 */
export interface JsonSyntaxValidatorData {
  error: Error;
  json: string;
}
