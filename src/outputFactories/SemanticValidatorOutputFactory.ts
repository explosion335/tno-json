import { ValidationOutputFactory } from "./validatorOutputFactoryInterface";

export class SemanticValidatorOutputFactory {
    convert(valid: boolean, data?: object | object[] | null): Object {
        let temp: object = new Object;
        if (valid == true) {
            if (data == null){
                return temp;
            }
            temp = data;
            return temp;
        }
        return temp;
    }
}