import { ValidationResult } from "../models/validationResult";
import { jsonSyntaxValidatorData } from "../validators/syntaxValidators/jsonSyntaxValidator";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

const stringFormat = new RegExp("position [0-9]+");
const errorPosMessage = new RegExp(" at position [0-9]+");

export class SyntaxValidatorOutputFactory implements ValidationOutputFactory {
  convert(
    valid: boolean,
    data?: jsonSyntaxValidatorData | null,
  ): ValidationResult {
    if (data) {
      const error = data.error;
      const errorMessage = error.message.substring(
        0,
        error.message.search(errorPosMessage),
      );

      if (error.message.search(stringFormat) != -1) {
        const pos = error.message.search(new RegExp("[0-9]+"));
        if (pos != -1) {
          const posError = +error.message.substring(pos);
          const errorDetails = this.extractErrorDetails(
            data.json,
            posError,
            errorMessage,
          );
          return { isValid: valid, errors: [errorDetails] };
        }
      }
      return {
        isValid: valid,
        errors: [{ colNumber: 0, lineNumber: 0, errorMessage: data.error.message }],
      };
    }
    return {
      isValid: valid,
    };
  };

  private extractErrorDetails(
    jsonString: string,
    pos: number,
    errorName: string,
  ): ErrorDetails {
    console.log(pos);
    const sub = jsonString.substring(0, pos);
    const lines = sub.split("\n");
    const count = lines.length;
    //const line =  lines[count-1];
    const col = lines[count - 1].length; // TODO: test whether this must increase by 1
    return { colNumber: col, lineNumber: count, errorMessage: errorName };
  }
}

interface ErrorDetails {
  colNumber: number;
  lineNumber: number;
  errorMessage: string;
  //line: string
}
