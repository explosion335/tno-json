import { SchemaObject } from "ajv";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { AjvUtil } from "./ajvUtil";
import { SemanticValidator } from "./semanticValidatorInterface";
import { ValidationResult } from "../../models/validationResult";

/*
 * Class that represents the schema validation step in the validation process. This file will validate the file's adherance to all the schemas
 * and it will return whether it is valid or not. If it is not valid it will also return the errors for why it is not.
*/
export class AjvSemanticValidator implements SemanticValidator {
  validateSemantics(
    obj: object,
    semantics: SchemaObject[],
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult {
    try {
      if (semantics.length > 0) { // check if there are any schemas to validate.
        const ajv = AjvUtil.getAjvInstance(semantics[0]); // Get the ajv instance for the type of json ex(2020, draft07 etc)

        if (semantics.length > 1) {
          for (let i = 1; i < semantics.length; i++) {
            AjvUtil.addSchema(ajv, semantics[i]); // Add all the schemas to be refferenced by the root.
          }
        }

        const validate = AjvUtil.getValidateFunction(ajv, semantics[0]); // Validate the schemas.

        // TODO: Remove cast (and allow for async validation?)
        const isValid = validate(obj) as boolean; // Transform the result into a boolean.

        return outputFactory
          ? outputFactory.convert(isValid, validate.errors)
          : { isValid: isValid, errors: validate.errors };
      }
      return outputFactory
        ? outputFactory.convert(true, null)
        : { isValid: true };
    } catch (e) { // If any errors occur in the validation step, give them to factory for processing as then we know the file is not adherent.
      return outputFactory
        ? outputFactory.convert(false, e)
        : { isValid: false, errors: [e.message] };
    }
  }
}
