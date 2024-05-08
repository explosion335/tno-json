import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";
import { jsonSyntaxValidator } from "../syntaxValidators/jsonSyntaxValidator";
import { SchemaErrors, ValidationResultsModel } from "../../Models/validationResultsModel";
import { AjvValidatorOutputFactory } from "../../outputFactories/semanticValidatorOutputFactory";
import { SyntaxValidatorOutputFactory } from "../../outputFactories/syntaxValidatorOutputFactory";


const syntaxOutputFactory = new SyntaxValidatorOutputFactory();
const semanticOutputFactory = new AjvValidatorOutputFactory();
const syntaxValidator = new jsonSyntaxValidator();
const semanticValidator = new AjvSemanticValidator();

export class AjvValidationController implements ValidatorController {
  private schemas: object[] = [];
  // private rules: object[] = [];
  private isSyntaxValid: boolean = true;
  private isSchemaValid: boolean = true;
  private syntaxErrors: object[] = [];
  private schemaErrors: SchemaErrors = {
    errors: [],
    warns: []
  };

  validate(
    file: string,
    schemas: string[],
    rules?: string[],
  ): ValidationResultsModel {
    try {
      const fileObj = this.parseStringIfValid(file) as object;
      schemas.forEach((schema) => {
        const output = this.parseStringIfValid(schema);
        output ? this.schemas.push(output) : null;
      });
      if (rules) {
        rules.forEach((rule) => {
          this.parseStringIfValid(rule);
        });
      }

      if (this.isSyntaxValid) {
        // syntax valid
        const output = semanticValidator.validateSemantics(
          fileObj,
          this.schemas,
          semanticOutputFactory,
        );
        console.log(output);
        this.isSchemaValid = output.isValid;
        if(!output.isValid && output.errors) {
          this.schemaErrors.errors = output.errors;
        }
        if(!output.isValid && output.warns) {
          this.schemaErrors.warns = output.warns;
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

  private parseStringIfValid(str: string): object | undefined {
    const output = syntaxValidator.validateSyntax(str, syntaxOutputFactory);
    this.isSyntaxValid = this.isSyntaxValid && output.isValid;
    
    if (output.isValid) {
      return JSON.parse(str);
    } else {
      // TODO: remove cast
      this.syntaxErrors.push(output.errors as object);
    }
  }
}