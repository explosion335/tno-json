import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { ValidationResult } from "../../Models/validationResult";

/**
 * An interface for syntax validation.
 *
 * An implementation of this interface should only validate the syntax
 * of the passed object. Additionally, it can use the passed
 * ValidationOutputFactory to format the output it will return.
 */
export interface SyntaxValidator {
  validateSyntax(
    obj: string,
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult;
}
