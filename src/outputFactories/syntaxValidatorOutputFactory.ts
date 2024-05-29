import { ValidationResult } from "../models/validationResult";
import { JsonSyntaxValidatorData } from "../validators/syntaxValidators/jsonSyntaxValidator";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

const stringFormat = new RegExp("position [0-9]+"); // The starting position of the substring containing the postion
const errorPosMessage = new RegExp(" at position [0-9]+"); // The ending position of the message for the error.

/*
 * A class that will deal with formating any error that pops up during the validationg of the syntax.
 * This class will return an object that will tell us if the synatx was valid or not, and if it is the latter,
 * it will also contain the line number, the column number and the error message.
 */
export class SyntaxValidatorOutputFactory implements ValidationOutputFactory {
  /**
   * Method that adds errors thrown by the syntax validation step to an array and it returns it.
   * @param valid Boolean on whether the file was schema valid or not.
   * @param data The error given by the validation process.
   * @returns A validation result that contains data about the validity of the file and an array of errors.
   */
  convert(
    valid: boolean,
    data?: JsonSyntaxValidatorData | null,
  ): ValidationResult {
    if (data) {
      // check if there is an error that we can fomrat,
      const error = data.error;
      const errorMessage = error.message.substring(
        0,
        error.message.search(errorPosMessage),
      ); // Extract the message of the error without the position.

      if (error.message.search(stringFormat) != -1) {
        // Check if the error contains any information about the position of the mistake
        const pos = error.message.search(new RegExp("[0-9]+")); // Extract the position in the error message for the postion of the mistake.
        if (pos != -1) {
          const posError = +error.message.substring(pos); // Extract the postion of the mistake in the file.
          const errorDetails = this.extractErrorDetails(
            // Get the details of the error.
            data.json,
            posError,
            errorMessage,
          );
          return { isValid: valid, errors: [errorDetails] };
        }
      }
      return {
        // Return the error details without the search as there was no position to find.
        isValid: valid,
        errors: [{ errorMessage: data.error.message }],
      };
    }
    return {
      isValid: valid,
    };
  }

  /*
   * A method to extract the line number, the column number based on the postion of the error in the file.
   */
  private extractErrorDetails(
    jsonString: string,
    pos: number,
    errorName: string,
  ): ErrorDetails {
    //console.log(pos);
    const sub = jsonString.substring(0, pos); // Exract the substring till the position.
    const lines = sub.split("\n"); // Separate the string into lines.
    const count = lines.length; // Count the lines.
    //const line =  lines[count-1];
    const col = lines[count - 1].length; // TODO: test whether this must increase by 1. Check the length of the final line.
    return { colNumber: col, lineNumber: count, errorMessage: errorName };
  }
}

/*
 * An interface that will contain the details of the error.
 * It will contain the column and the line number of where the syntax mistake is.
 * It will also contain the error message and if needed the line itself.
 */
export interface ErrorDetails {
  colNumber?: number;
  lineNumber?: number;
  errorMessage: string;
  //line: string
}
