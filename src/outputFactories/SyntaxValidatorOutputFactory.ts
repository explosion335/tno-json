import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

export class SyntaxValidatorOutputFactory {
    convert(valid: boolean, data?: object | object[] | null): Object {
        if(valid == true) {
            return Object;
        }
        return Object;
    }
}