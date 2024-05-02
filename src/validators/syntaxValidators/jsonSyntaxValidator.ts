import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";

export class jsonSyntaxValidator implements SyntaxValidator {

  validateSyntax(obj: object, outputFactory?: ValidationOutputFactory | null): object {
    try {
      JSON.parse(JSON.stringify(obj));
      const result = { isValid: true, error: null };
      return outputFactory ? outputFactory.convert(true, result) : result;
    } catch (error: unknown) {
      const result = { isValid: false, error: error.message };
      return outputFactory ? outputFactory.convert(false, result) : result;
    }
  }
}
