import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { ValidationResult } from "../../Models/validationResult";

/**
 * An interface for validating the semantics of an object
 *
 * Implementations of this interface should only validate the
 * semantics of the passed object, not anything else. Additionally,
 * an implementation can use the passed ValidationOutputFactory to
 * format the results.
 */
export interface SemanticValidator {
  validateSemantics(
    obj: object,
    semantics: object[],
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult;
}
