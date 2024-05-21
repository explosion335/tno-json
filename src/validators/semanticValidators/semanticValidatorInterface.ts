import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { ValidationResult } from "../../models/validationResult";

/**
 * An interface for validating the semantics of an object
 *
 * Implementations of this interface should only validate the
 * semantics of the passed object, not anything else. Additionally,
 * an implementation can use the passed ValidationOutputFactory to
 * format the results.
 */
export interface SemanticValidator {
  /**
   * Function that validates the object according
   * to semantic rules.
   * 
   * @param obj The object to be validated
   * @param semantics The semantic rules
   * @param outputFactory Optional output factory, for output formatting
   */
  validateSemantics(
    obj: object,
    semantics: object[],
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult;
}
