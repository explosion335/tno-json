import { ValidatorController } from "./validatorControllerInterface";
import { AjvSemanticValidator } from "../semanticValidators/ajvSemanticValidator";
import { SemanticValidatorOutputFactory } from "../../outputFactories/SemanticValidatorOutputFactory";
import { ValidationModel } from "../../Models/ValidationModel";
import { SyntaxValidatorOutputFactory } from "../../outputFactories/SyntaxValidatorOutputFactory";


export class AjvValidationController implements ValidatorController{
  validate(body: Buffer): object{
    // cast to string, then to object
    try {
      const stringOfBody = body.toString();
      const obj = JSON.parse(stringOfBody) as ValidationModel;
  
      const resultSemantics = new AjvSemanticValidator()
        .validateSemantics(obj.file, obj.schemas, new SemanticValidatorOutputFactory());
      //Validate buisness when needed;
      return resultSemantics;
    } catch(err) {
      if(err instanceof SyntaxError) {
        const output = new SyntaxValidatorOutputFactory().convert(false, {error: err.message,  body: body.toString()});
        console.log(output);
        return output;
      }
      return {};
    }
  }
}