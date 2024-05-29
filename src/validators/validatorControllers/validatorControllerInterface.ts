/**
 * An interface for controlling the validation process.
 * 
 * An implementation of this interface should not validate 
 * anything, it should call other validation functions
 * and combine the output to be passed back to the caller.
 */
export interface ValidatorController {
  /**
   * Validates the file with the schemas and rules
   * @param file The file to be validated
   * @param schemas The schemas
   * @param rules The rules
   */
  validate(file: unknown, schemas?: unknown[] | null, rules?: unknown[] | null): object;
}