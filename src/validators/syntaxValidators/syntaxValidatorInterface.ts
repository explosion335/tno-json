import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { ValidationResult } from "../../models/validationResult";

/**
 * An interface for syntax validation.
 *
 * An implementation of this interface should only validate the syntax
 * of the passed object. Additionally, it can use the passed
 * ValidationOutputFactory to format the output it will return.
 */
export interface SyntaxValidator {
  /**
   * Function for validating the syntax of an object
   * @param obj The object
   * @param outputFactory Optional output factory to format output
   */
  validateSyntax(
    obj: string,
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult;
}
