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

  constructor() {
    this.schemas = [];
    this.isSyntaxValid = true;
    this.isSchemaValid = true;
    this.syntaxErrors = [];
  }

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
        output ? this.schemas.push(output) : null;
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
      }
    } catch (e) {
      console.log(e);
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
      // TODO: remove cast
      this.syntaxErrors.push(output.errors as object); // Add all the errors
    }
  }
}
