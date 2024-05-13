import { ErrorObject } from "ajv";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";
import { ValidationResult } from "../models/validationResult";

/*
 * A class that solely deal with transforming the error log that we get
 * during the validation step with the format that we would like. That format will be 
 * in the form of defined interface.
 * That interface contains a boolean that will indicate the validity of the schemas and 
 * an array that will contain all the errors details(name and the message of it).
*/
export class AjvValidatorOutputFactory implements ValidationOutputFactory {
  convert(
    valid: boolean,
    data?: Error | ErrorObject<string, Record<string, unknown>, unknown>[] | null,
  ): ValidationResult {
    if(data) { // we check if the data that we got contains any errors
      const errors: object[] = []; // Intialise the above mentioned array.
      if(data instanceof Error) { // If statement to make sure we dont overlook any other sort of error object type
        errors.push({ type: data.name, message: data.message }); // add the details of the error in the array/
      } else {
        data.forEach(error => { // We push all the unknown errors in the array.
          errors.push(error);
        });
      }
      return { isValid: valid, errors: errors };
    }
    return { isValid: valid };
  }
}