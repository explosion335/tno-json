import { ErrorObject } from "ajv";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";
import { ValidationResult } from "../models/validationResult";

export class AjvValidatorOutputFactory implements ValidationOutputFactory {
  convert(
    valid: boolean,
    data?: Error | ErrorObject<string, Record<string, unknown>, unknown>[] | null,
  ): ValidationResult {
    if(data) {
      const errors: object[] = [];
      if(data instanceof Error) {
        errors.push({ type: data.name, message: data.message });
      } else {
        data.forEach(error => {
          errors.push(error);
        });
      }
      return { isValid: valid, errors: errors };
    }
    return { isValid: valid };
  }
}