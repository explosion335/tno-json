"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultValidator = void 0;
const ajv_1 = __importDefault(require("ajv"));
const ajv = new ajv_1.default();
//A class that houses the function we use to validate JSON files
class defaultValidator {
    /**
     * A Function that accepts two JSON objects representing a JSON file to
     * validate and the schema to validate the file against. It then validates
     * the JSON file using AJV's validate() function. It returns a JSON object
     * containing the validation results.
     *
     * @param object A JSON object representing the file to be validated.
     * @param schema A JSON object representing the JSON schema that the file
     * is to be validated against.
     * @returns A JSON object containing the validation results.
     */
    validate(object, schema) {
        if (schema) {
            const validate = ajv.compile(schema); //Compiling schema so we can use it for validation.
            const res = validate(object); //Validating the contents of the JSON file against the schema.
            if (res) {
                return undefined;
            }
            else {
                const errorJSONString = JSON.stringify(validate.errors); //Turn AJV ErrorObject into JSON string.
                const errorJSONObj = JSON.parse(errorJSONString); //Parse JSON string to make JSON object.
                return errorJSONObj; //Return JSON object.
            }
        }
    }
}
exports.defaultValidator = defaultValidator;
