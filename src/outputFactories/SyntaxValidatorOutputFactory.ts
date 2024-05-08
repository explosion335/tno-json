import { ValidationResult } from "../Models/validationResult";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

const stringFormat = new RegExp("position [0-9]+")
const errorPosMessage = new RegExp(" at position [0-9]+");

export class SyntaxValidatorOutputFactory implements ValidationOutputFactory {
  convert(valid: boolean, data?: Error | null): ValidationResult {
    // console.log(data);
    if(data) {
      const errorMessage = data.message.substring(0, data.message.search(errorPosMessage));
      
      if(data.message.search(stringFormat) != -1) {
        // The message field is of the right type
        // to extract the position of the syntax error
        
        const pos = data.message.search(new RegExp("[0-9]+"));
        if(pos != -1) {
          const posError = +data.message.substring(pos);
          const errorDetails = this.extractErrorDetails(data.message, posError, errorMessage);
          return { isValid: false, errors: [errorDetails] };
        }
      }
      return { isValid: false, errors: [{colNumber: 0, lineNumber: 0, errorMessage: errorMessage}]};
    }
    return {
      isValid: true
    };
  }

  extractErrorDetails(jsonString: string, pos: number, errorName: string): ErrorDetails {
    const sub = jsonString.substring(0, pos);
    const lines = sub.split("\n");
    const count = lines.length;
    //const line =  lines[count-1];
    const col = lines[count - 1].length + 1;
    return {colNumber: col, lineNumber: count, errorMessage: errorName};
  }

}

interface ErrorDetails{
  colNumber: number
  lineNumber: number
  errorMessage:string
  //line: string
}