import { ErrorObject } from "ajv";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";
import { ValidationResult } from "../models/validationResult";

export class AjvValidatorOutputFactory implements ValidationOutputFactory {
  convert(
    valid: boolean,
    data?: AjvValidatorOutputInterface | null,
  ): ValidationResult {
    if (data) {
      const errors: object[] = [];
      const warns: object[] = [];
      if (data.errors) {
        data.errors.forEach((error) => {
          console.log(error.message);
          errors.push({ message: error.message });
        });
      }
      if (data.warns) {
        data.warns.forEach((warn) => {
          console.log(warn);
          warns.push(warn);
        });
      }
      return { isValid: valid, errors: errors, warns: warns };
    }
    return { isValid: valid };
  }
}

export interface AjvValidatorOutputInterface {
  errors?: Error[] | null;
  warns?: ErrorObject<string, Record<string, unknown>, unknown>[] | null;
}
