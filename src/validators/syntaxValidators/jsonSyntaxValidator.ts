import { ValidationResult } from "../../models/validationResult";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";

// Custom error class with an HTTP status code
class ValidationError extends Error {
  statusCode: number;
  
  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = statusCode;
  }
}

// Sanitize the JSON, throw an error if the key `__proto__` is in the object
const cleaner = (key: string, value: unknown): unknown => {
  if (key === "__proto__") {
    const error = new ValidationError("The key `__proto__` is not allowed in this JSON object", 400);
    throw error;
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
      const validationErrorData: JsonSyntaxValidatorData = {
        error: e instanceof Error ? e : new Error("Unknown error"),
        json: obj,
      };

      if (e instanceof ValidationError) {
        validationErrorData.error = e;
      }

      return outputFactory
        ? outputFactory.convert(false, validationErrorData)
        : { 
            isValid: false, 
            errors: [{ message: e.message }],
            statusCode: e instanceof ValidationError ? e.statusCode : 500 
          };
    }
  }
}

/**
 * Interface for the type of object passed to an output factory
 */
export interface JsonSyntaxValidatorData {
  error: Error;
  json: string;
}
