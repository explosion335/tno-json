import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";
import { JsonSyntaxValidator } from "../syntaxValidators/jsonSyntaxValidator";
import { ValidationResultsModel } from "../../models/validationResultsModel";
import { AjvValidatorOutputFactory } from "../../outputFactories/ajvValidatorOutputFactory";
import { SyntaxValidatorOutputFactory } from "../../outputFactories/syntaxValidatorOutputFactory";

const syntaxOutputFactory = new SyntaxValidatorOutputFactory();
const semanticOutputFactory = new AjvValidatorOutputFactory();
const syntaxValidator = new JsonSyntaxValidator();
const semanticValidator = new AjvSemanticValidator();

/**
 * Class AjvValidationController
 *
 * Controls which validators and output factories are used. This implementation
 * validates the syntax of each stringified object, but does not validate any rules
 */
export class AjvValidationController implements ValidatorController {
  private schemas: object[];
  private isSyntaxValid: boolean;
  private isSchemaValid: boolean;
  private syntaxErrors: object[];
  private schemaErrors: object[] | null | undefined;
  private statusCode: number; // Internal status code property

  constructor() {
    this.schemas = [];
    this.isSyntaxValid = true;
    this.isSchemaValid = true;
    this.syntaxErrors = [];
    this.statusCode = 200; // Default status code
  }
  /**
   * The function that deals with the validation steps of the whole file  along with the schemas. It delegates tasks to different
   * validators.
   * @param file The file to be validated. 
   * @param schemas The schemas to be validated "on" the filed.
   * @param rules The buisness rules(Not implemented in this version. Not needed)
   * @returns Whether the file passed all the validation steps and if it didn't, the result will also contain the erros with the reasoning
   * for why it didnt pass.
   */
  validate(
    file: string,
    schemas: string[],
    rules?: string[],
  ): ValidationResultsModel {
    try {
      const fileObj = this.parseStringIfValid(file) as object;
      schemas.forEach((schema) => {
        // Parse each schema
        const output = this.parseStringIfValid(schema);
        if (output) this.schemas.push(output);
      });
      if (rules) {
        // Parse each rule
        rules.forEach((rule) => {
          this.parseStringIfValid(rule);
        });
      }

      if (this.isSyntaxValid) {
        // Only continue if there are no syntax errors
        const output = semanticValidator.validateSemantics(
          fileObj,
          this.schemas,
          semanticOutputFactory,
        ); // Schema validation
        this.isSchemaValid = output.isValid;
        if (!output.isValid) {
          this.schemaErrors = output.errors;
        }
      } else {
        this.statusCode = 400; // Set status code to 400 for syntax validation errors
      }
    } catch (e) {
      console.log(e);
      this.statusCode = 500; // Set status code to 500 for unexpected errors
    }

    return {
      syntaxValid: this.isSyntaxValid,
      schemaValid: this.isSchemaValid,
      rulesValid: true,
      syntaxErrors: this.syntaxErrors,
      schemaErrors: this.schemaErrors,
    };
  }

  /**
   * Validates the syntax of the object. If there are no
   * syntax errors, it will return the parsed object.
   * @param str The stringified object
   * @returns The object or undefined
   */
  private parseStringIfValid(str: string): object | undefined {
    const output = syntaxValidator.validateSyntax(str, syntaxOutputFactory); // Validate the syntax
    this.isSyntaxValid = this.isSyntaxValid && output.isValid;

    if (output.isValid) {
      return JSON.parse(str); // Parse it into an object as we know it is valid
    } else {
      this.syntaxErrors.push(output.errors as object); // Add all the errors
    }
  }

  /**
   * Get the status code for the current validation results
   * @returns The status code
   */
  getStatusCode(): number {
    return this.statusCode;
  }
}
