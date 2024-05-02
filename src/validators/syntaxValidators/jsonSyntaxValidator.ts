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

// export class JsonSyntaxValidator {
//   //A class that allows us to validate the syntax of the JSON input.
//
//   /**
//    * A function that allows us to validate the syntax of the JSON object
//    * we receive from the user's input by making sure it is of the right type
//    * and that the object is not null, making use of the fact that the JSON
//    * object cannot be properly initialized if the user's input does not abide
//    * by JSON syntax rules.
//    *
//    * @param jsonObject The object containing the JSON to be validated.
//    * @returns A boolean value that represents whether or not the JSON syntax
//    * is valid.
//    */
//   static validateJsonSyntax(jsonObject: unknown): boolean {
//     try {
//       return typeof jsonObject === "object" && jsonObject !== null;
//     } catch (error) {
//       return false;
//     }
//   }
// }
