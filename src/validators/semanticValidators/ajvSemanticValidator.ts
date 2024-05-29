import { Schema } from "ajv";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { AjvUtil } from "./ajvUtil";
import { SemanticValidator } from "./semanticValidatorInterface";
import { ValidationResult } from "../../models/validationResult";
import { JsonSchemaError } from "../../models/jsonSchemaError";

/**
 * Class AjvSemanticValidator
 *
 * Implementation of SemanticValidator. Uses Ajv to
 * validate the semantics of the passed object.
 *
 * If the request contains more than 1 schema, then
 * we assume that the first schema is the rootschema.
 * That is, the rootschema validates the root of the object
 * and might reference the other schemas
 */
export class AjvSemanticValidator implements SemanticValidator {
  /**
   * The method that deals with the validation of schemas against a file.
   * @param obj The file with on which we are going to check the schemas against
   * @param semantics The array of schemas that will be checked witht the file.
   * @param outputFactory The factory that will model the result in a manner that is eaasy to process.
   * @returns The processed result.
   */
  validateSemantics(
    obj: unknown,
    semantics: unknown[],
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult {
    let ajv;
    try {
      if (semantics.length > 0) {
        const rootschema = semantics[0];
        // check if there are any schemas to validate.
        ajv = AjvUtil.getAjvInstance(rootschema || undefined); // Get the ajv instance
        
        if (semantics.length > 1) {
          for (let i = 1; i < semantics.length; i++) {
            AjvUtil.addSchema(ajv, semantics[i]); // Add all the schemas to the Ajv instance
          }
        }

        const validate = AjvUtil.getValidateFunction(ajv, rootschema as Schema); // Get the validate function

        // TODO: Remove cast (and allow for async validation?)
        const isValid = validate(obj) as boolean;
        AjvUtil.removeAllSchemas(ajv);
        return outputFactory
        ? outputFactory.convert(isValid, validate.errors)
        : { isValid: isValid, errors: validate.errors };
      }
      return outputFactory
      ? outputFactory.convert(true, null)
      : { isValid: true };
    } catch (e) {
      // Catches errors that occurs when initialising the Ajv instance
      if (ajv) AjvUtil.removeAllSchemas(ajv);
      throw new JsonSchemaError(e.message);
    }
  }
}
