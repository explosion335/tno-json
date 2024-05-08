import { ValidationResult } from "../Models/validationResult";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

const stringFormat = new RegExp("position [0-9]+")
const errorPosMessage = new RegExp("at");

export class SyntaxValidatorOutputFactory implements ValidationOutputFactory {
  convert(valid: boolean, data?: object | null): ValidationResult {
    // console.log(data);
    if(data && "error" in data && "body" in data) {
      const errorMessage = (data.error as string).substring(0, (data.error as string).search(errorPosMessage)-1);
      
      if((data.error as string).search(stringFormat) != -1) {
        // The message field is of the right type
        // to extract the position of the syntax error
        
        const pos = (data.error as string).search(new RegExp("[0-9]+"));
        if(pos != -1) {
          const posError = +(data.error as string).substring(pos);
          const errorDetails = this.extractErrorDetails((data.body as string), posError, errorMessage);
          return errorDetails;
        }
      }
      return {colNumber: 0, lineNumber: 0, errorMessage: errorMessage};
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
    const col = lines[count-1].length + 1;
    return {colNumber: col, lineNumber: count, errorMessage: errorName};
  }

}

interface ErrorDetails{
  colNumber: number
  lineNumber: number
  errorMessage:string
  //line: string
}