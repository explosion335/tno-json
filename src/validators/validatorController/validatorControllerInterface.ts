/**
 * An interface for controlling the validation process.
 * 
 * An implementation of this interface should not validate 
 * anything, it should call other validation functions
 * and combine the output to be passed back to the caller.
 */
export interface ValidatorController {
  validate(file: unknown, schemas?: unknown[], rules?: unknown[]): object;
}