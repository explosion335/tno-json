import { Validator } from "./validatorInterface";
import Ajv from "ajv";

const ajv = new Ajv();

class defaultValidator implements Validator {
    validate(object: JSON, schema?: JSON | undefined): JSON | boolean{
        if (schema) {
            const validate = ajv.compile(schema);
            const res = validate(object);
            if (res) {
                return true;
            } else {
                return false;
            }
        }
    }
}