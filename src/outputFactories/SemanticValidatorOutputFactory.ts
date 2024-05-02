import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

export class SemanticValidatorOutputFactory implements ValidationOutputFactory {
  convert(valid: boolean, data?: object | object[] | null): object {
    let temp: object = new Object;
    if (valid == true) {
      if (data == null) {
        return temp;
      }
      temp = data;
      return temp;
    }
    return temp;
  }
}