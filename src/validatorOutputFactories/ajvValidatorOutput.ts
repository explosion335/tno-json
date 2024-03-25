import { ErrorObject } from "ajv";
import { validatorOutputFactoryInterface } from "./validatorOutputFactoryInterface";

export class ajvValidatorOutput implements validatorOutputFactoryInterface {
    convert(output: ErrorObject<string, Record<string, any>, unknown>[] | null | undefined, valid: boolean) {
        if (valid) {
            return JSON.parse(JSON.stringify("Valid object"));
        } else {
            return JSON.parse(JSON.stringify(output));
        }
    }
}