import { ValidationOutputFactory } from "../../outputFactories/validatorOutputFactoryInterface";
import { SyntaxValidator } from "./syntaxValidatorInterface";

export class jsonSyntaxValidator implements SyntaxValidator {

  validateSyntax(obj: string, outputFactory?: ValidationOutputFactory | null): object {
    try {
      JSON.parse(obj);
      const result = { isValid: true, error: null };
      return outputFactory ? outputFactory.convert(true, result) : result;
    } catch (error) {
      const result = { isValid: false, error: error.message };
      return outputFactory ? outputFactory.convert(false, result) : result;
    }
  }
}
