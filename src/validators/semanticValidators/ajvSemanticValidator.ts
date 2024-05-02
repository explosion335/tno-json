import { SchemaObject } from "ajv";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { AjvUtil } from "./ajvUtil";
import { SemanticValidator } from "./semanticValidatorInterface";

export class AjvSemanticValidator implements SemanticValidator {
  validateSemantics(
    obj: object,
    semantics: SchemaObject[],
    outputFactory?: ValidationOutputFactory | null,
  ): object {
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

        return outputFactory ? outputFactory.convert(isValid, validate.errors) : {Valid: isValid, Errors: validate.errors};
      }
      return outputFactory ? outputFactory.convert(true, null) : {Valid: true};
    } catch (e) {
      console.log("Error occurred:");
      console.log(e);
      return outputFactory ? outputFactory.convert(false, { errors: e.message }) : {Valid: false, Errors: e.message};
    }
  }
}
