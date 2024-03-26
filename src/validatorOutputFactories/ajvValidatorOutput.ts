import { ErrorObject } from "ajv";
import { validatorOutputFactoryInterface } from "./validatorOutputFactoryInterface";

/**
 * ajvValidatorOutput class. 
 * Used to convert the output of a Ajv 
 * validation process into a JSON object
 */
export class ajvValidatorOutput implements validatorOutputFactoryInterface {
    static validObject = JSON.parse(JSON.stringify("Valid object"));
    /**
     * Converts the output of the validation into a JSON object
     * @param output The error output of the validation
     * @param valid If true, will not use the output to return JSON object
     * @returns A JSON object containing the validation results
     */
    convert(output: ErrorObject<string, Record<string, any>, unknown>[] | null | undefined, valid: boolean) {
        if (valid) {
            return ajvValidatorOutput.validObject;
        } else {
            return JSON.parse(JSON.stringify(output || null));
        }
    }
}