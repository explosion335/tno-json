import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";
import { JsonSyntaxValidator } from "../syntaxValidators/jsonSyntaxValidator";
import { ValidationResultsModel } from "../../models/validationResultsModel";
import { AjvValidatorOutputFactory } from "../../outputFactories/ajvValidatorOutputFactory";
import { SyntaxValidatorOutputFactory } from "../../outputFactories/syntaxValidatorOutputFactory";
import { Schema } from "ajv";
import { InvalidRequestModel } from "../../models/invalidRequestModel";
import { JsonSchemaError } from "../../models/jsonSchemaError";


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
  private schemas: Schema[];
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
    this.schemaErrors = [];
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
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    rules: string[] | null,
  ): ValidationResultsModel | InvalidRequestModel {
    try {
      for(let i = 0; i < schemas.length; i++) {
        // Schemas can be either true, false or an object
        const schema = this.parseStringIfValid(schemas[i]) as Schema;
        if((schema instanceof Object || typeof schema == "boolean") && !(schema instanceof Array)) {
          this.schemas.push(schema);
        } else {
          this.statusCode = 400;
          const returnObject = {
            status: 400,
            field: "schemas",
            index: i
          } as InvalidRequestModel
          if(!this.isSyntaxValid) {
            // Syntax error
            returnObject.error = this.syntaxErrors[0];
            returnObject.message = "Syntax error";
          } else {
            returnObject.message = "Wrong type passed as schema: A JSON schema should be an object or boolean, not " + typeof schema;
          }
          return returnObject;
        }
      }

      const fileObj = this.parseStringIfValid(file);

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
        return {
          status: 400,
          field: "file",
          error: this.syntaxErrors[0]
        } as InvalidRequestModel
      }
    } catch (e) {
      if(e instanceof JsonSchemaError) {
        this.statusCode = 400;
        return {
          status: 400,
          message: e.message,
          field: "schemas"
        } as InvalidRequestModel;
      } else {
        console.log(e);
      }
    }

    return this.createResult();
  }

  /**
   * Get the status code for the current validation results
   * @returns The status code
   */
  getStatusCode(): number {
    return this.statusCode;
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

  private createResult() {
    return {
      syntaxValid: this.isSyntaxValid,
      schemaValid: this.isSchemaValid,
      rulesValid: true,
      syntaxErrors: this.syntaxErrors,
      schemaErrors: this.schemaErrors,
    };
  }
}
