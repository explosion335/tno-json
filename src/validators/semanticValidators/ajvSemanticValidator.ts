import { SchemaObject } from "ajv";
import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { AjvInstantiator } from "./ajvInstantiator";
import { SemanticValidator } from "./semanticValidatorInterface";



export class AjvSemanticValidator implements SemanticValidator {
  validateSemantics(obj: object, semantics: SchemaObject[], outputFactory?: ValidationOutputFactory | null): object {
    if (semantics.length > 0) {
      const ajv = AjvInstantiator.getAjvInstance(semantics[0] as SchemaObject);

      // The first schema will be the root schema, we add the rest of the schemas
      if (semantics.length > 1) {
        for(let i = 1; i < semantics.length; i++) {
          ajv.addSchema(semantics[i]);
        }
      }
      const validate = ajv.compile(semantics[0]);

      const isValid = validate(obj);

      ajv.removeSchema();     // Remove all cached schema's

      return this.formatOutput(isValid, validate.errors, outputFactory);
    }
    return this.formatOutput(true, null, outputFactory);
  }

  private formatOutput(isValid: boolean, data?: object | object[] | null, outputFactory?: ValidationOutputFactory | null): object {
    if (outputFactory) {
      return outputFactory.convert(isValid, data);
    }
    return {
      Valid: isValid,
      Errors: data,
    };
  }
}