import { ValidationResult } from "../Models/validationResult";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

const stringFormat = new RegExp("position [0-9]+")

export class SyntaxValidatorOutputFactory implements ValidationOutputFactory {
  convert(valid: boolean, data?: object | null): ValidationResult {
    // console.log(data);
    if(data && "error" in data && "body" in data) {
      if((data.error as string).search(stringFormat) != -1) {
        // The message field is of the right type
        // to extract the position of the syntax error

        const pos = (data.error as string).search(new RegExp("[0-9]+"));
        console.log(pos);
        if(pos != -1) {
          const posError = +(data.error as string).substring(pos);
          console.log(posError);
          const lineNum = this.extractLineNumber((data.body as string), posError);
          console.log(lineNum);
        }
      }
    }
    return {
      isValid: true
    };
  }

  extractLineNumber(jsonString: string, pos: number): number {
    const sub = jsonString.substring(0, pos);
    console.log(sub);
    const count = sub.split("\n").length - 1;
    return count;
  }
}