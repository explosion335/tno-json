import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";
import { jsonSyntaxValidator } from "../syntaxValidators/jsonSyntaxValidator";
import { ValidationResultsModel } from "../../models/validationResultsModel";
import { AjvValidatorOutputFactory } from "../../outputFactories/ajvValidatorOutputFactory";
import { SyntaxValidatorOutputFactory } from "../../outputFactories/syntaxValidatorOutputFactory";

const syntaxOutputFactory = new SyntaxValidatorOutputFactory();
const semanticOutputFactory = new AjvValidatorOutputFactory();
const syntaxValidator = new jsonSyntaxValidator();
const semanticValidator = new AjvSemanticValidator();

/*
 * A class that will validate the file. It will first validate its syntax and then its adherance to the schemas.
 * If any along the way it will fail, it will return the errors to help the user identify the error and correct it.
 * The validation process is split up, and a there is a specific class for each step in order to comply with the separation of concerns.
*/
export class AjvValidationController implements ValidatorController {
  private schemas: object[] = [];
  private isSyntaxValid: boolean = true;
  private isSchemaValid: boolean = true;
  private syntaxErrors: object[] = [];
  private schemaErrors: object[] | null | undefined = [];

  validate(
    file: string,
    schemas: string[],
    rules?: string[],
  ): ValidationResultsModel {
    try {
      const fileObj = this.parseStringIfValid(file) as object; // Check if the file is syntacitcally valid.
      schemas.forEach((schema) => {// Check if all the schemas are syntacitcally valid.
        const output = this.parseStringIfValid(schema);
        output ? this.schemas.push(output) : null;
      });
      if (rules) { // // Check if the rules are syntacitcally valid.
        rules.forEach((rule) => {
          this.parseStringIfValid(rule);
        });
      }

      if (this.isSyntaxValid) {
        // All our object are valid from a syntax perspective
        const output = semanticValidator.validateSemantics( // validate the schemas
          fileObj, 
          this.schemas,
          semanticOutputFactory,
        );
        this.isSchemaValid = output.isValid; // Asign the boolean based on the validation result.
        if (!output.isValid) {
          this.schemaErrors = output.errors; // Make sure to store the errors.
        }
      }
    } catch (e) {
      console.log(e);
    }

    return { // Return the result.
      syntaxValid: this.isSyntaxValid,
      schemaValid: this.isSchemaValid,
      rulesValid: true,
      syntaxErrors: this.syntaxErrors,
      schemaErrors: this.schemaErrors,
    };
  }

  /*
   * Method to check if an object is synatically valid by calling the specifc class that is reponsable for that step.
  */
  private parseStringIfValid(str: string): object | undefined {
    const output = syntaxValidator.validateSyntax(str, syntaxOutputFactory); // Validate the syntax
    console.log(output);
    this.isSyntaxValid = this.isSyntaxValid && output.isValid; // Make sure that every object was valid till this point and add this new result.

    if (output.isValid) {
      return JSON.parse(str); // Parse it into an object as we know it is valid.
    } else {
      // TODO: remove cast
      this.syntaxErrors.push(output.errors as object); // Add all the errors to the log.
    }
  }
}
