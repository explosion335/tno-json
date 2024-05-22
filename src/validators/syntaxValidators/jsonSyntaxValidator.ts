import { ValidationResult } from "../../models/validationResult";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";

// Sanitize the JSON, throw an error if the key `__proto__` is in the object
const cleaner = (key: string, value: unknown): unknown => {
  if (key === "__proto__") {
    throw new Error("The key `__proto__` is not allowed in this JSON object");
  }
  return value;
};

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
      JSON.parse(obj, cleaner); // Try parsing it into an object
      return outputFactory
        ? outputFactory.convert(true, null)
        : { isValid: true };
    } catch (e) {
      // Catch and pass error to output factory or return error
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
