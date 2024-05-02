import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

export class SemanticValidatorOutputFactory {
    convert(valid: boolean, data?: object | object[] | null): Object {
        if(valid == true) {
            return Object;
        }
        return Object;
    }
}