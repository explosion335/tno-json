import { ValidationResult } from "../models/validationResult";

/*
 * An interface that represents a basic implementation of a class that can format
 * the output of a validator so that it can be sent to a frontend and presented
 * to a user.
 *
 * The first argument will tell the output factory whether the validation
 * was successful and that it couldn't find any mistakes. The second argument
 * can be used to pass additional data like errors, warnings, etc.
 */
export interface ValidationOutputFactory {
  /**
   * Converts the passed data into a implementation specific format.
   * Returns a ValidationResult object
   * @param valid True if validation was successful and no issues where found, false otherwise
   * @param data Object or array of objects containing data about errors, warns, etc
   */
  convert(valid: boolean, data?: object | object[] | null): ValidationResult;
}
