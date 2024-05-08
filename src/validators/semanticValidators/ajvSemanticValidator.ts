import { SchemaObject } from "ajv";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { AjvUtil } from "./ajvUtil";
import { SemanticValidator } from "./semanticValidatorInterface";
import { ValidationResult } from "../../Models/validationResult";

export class AjvSemanticValidator implements SemanticValidator {
  validateSemantics(
    obj: object,
    semantics: SchemaObject[],
    outputFactory?: ValidationOutputFactory | null,
  ): ValidationResult {
    try {
      if (semantics.length > 0) {
        const ajv = AjvUtil.getAjvInstance(semantics[0]);

        if (semantics.length > 1) {
          for (let i = 1; i < semantics.length; i++) {
            AjvUtil.addSchema(ajv, semantics[i]);
          }
        }

        const validate = AjvUtil.getValidateFunction(ajv, semantics[0]);

        // TODO: Remove cast (and allow for async validation?)
        const isValid = validate(obj) as boolean;

        console.log(isValid);
        console.log(validate.errors);

        return outputFactory
          ? outputFactory.convert(isValid, { warns: validate.errors })
          : { isValid: isValid, warns: validate.errors };
      }
      return outputFactory
        ? outputFactory.convert(true, null)
        : { isValid: true };
    } catch (e) {
      return outputFactory
        ? outputFactory.convert(false, { errors: [e] })
        : { isValid: false, errors: [e.message] };
    }
  }
}
