import { ErrorObject } from "ajv";
import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

export class SemanticValidatorOutputFactory implements ValidationOutputFactory {
  convert(valid: boolean, data?: ErrorObject<string, Record<string, unknown>, unknown>[] | null): object {
    if(data) {
      
    }
    return {};
  }
}