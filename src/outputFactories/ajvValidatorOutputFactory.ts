import { ErrorObject } from "ajv";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";
import { ValidationResult } from "../models/validationResult";

/*
 * Class AjvValidatorOutputFactory
 *
 * Implements the ValidationOutputFactory interface, build specific for handling errors
 * thrown by Ajv while validating or on initialisation of the Ajv instance.
 */
export class AjvValidatorOutputFactory implements ValidationOutputFactory {
  convert(
    valid: boolean,
    data?:
      | Error
      | ErrorObject<string, Record<string, unknown>, unknown>[]
      | null,
  ): ValidationResult {
    if (data) {
      const errors: object[] = []; // Initialise errors array
      if (data instanceof Error) {
        // Error while initialising Ajv
        errors.push({ type: data.name, message: data.message });
      } else {
        // Validation errors
        data.forEach((error) => {
          errors.push(error);
        });
      }
      return { isValid: valid, errors: errors };
    }
    return { isValid: valid };
  }
}
