import { SyntaxValidationError } from "../app";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

const stringFormat = new RegExp("Bad control character in string literal in JSON at position [0-9]+")

export class SyntaxValidatorOutputFactory implements ValidationOutputFactory {
  convert(valid: boolean, data?: SyntaxValidationError | null): object {
    if(data) {
      if(data.message.search(stringFormat) != -1) {
        // The message field is of the right type
        // to extract the position of the syntax error

        const pos = data.message.search(new RegExp("[0-9]+"));
        if(pos != -1) {
          console.log(data.body);
          const posError = +data.message.substring(pos);
          const lineNum = this.extractLineNumber(data.body, posError);
          console.log(lineNum);
        }
      }
    }
    return {};
  }

  extractLineNumber(jsonString: string, pos: number): number {
    const sub = jsonString.substring(0, pos);
    const count = (sub.match(new RegExp("\\n")) || []).length;
    return count;
  }
}