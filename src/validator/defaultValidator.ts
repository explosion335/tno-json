import { Validator } from "./validatorInterface";
import Ajv from "ajv";

const ajv = new Ajv();

export class defaultValidator implements Validator {
    validate(object: JSON, schema?: JSON | undefined): JSON | undefined {
        console.log(object);
        console.log(schema);
        if (schema) {
            const validate = ajv.compile(schema);
            const res = validate(object);
            console.log(res);
            if (res) {
                return undefined;
            } else {
                console.log(validate.errors)
                return undefined;
            }
        }
    }
}