import { ErrorObject } from "ajv";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";
import { ValidationResult } from "../models/validationResult";

/*
 * Class AjvValidatorOutputFactory
 *
 * Implements the ValidationOutputFactory interface, build specific for handling errors
 * thrown by Ajv while validating.
 */
export class AjvValidatorOutputFactory implements ValidationOutputFactory {
  /**
   * Method that returns the errors thrown by the schema validation step.
   * @param valid Boolean on whether the file was schema valid or not.
   * @param data The error given by the validation process.
   * @returns A validation result that contains data about the validity of the file and an array of errors.
   */
  convert(
    valid: boolean,
    data?:
      | ErrorObject<string, Record<string, unknown>, unknown>[]
      | null,
  ): ValidationResult {
    if (data) {
      return { isValid: valid, errors: data };
    }
    return { isValid: valid };
  }
}
