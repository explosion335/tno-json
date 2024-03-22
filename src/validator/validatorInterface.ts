/**
 * An interface that represents a basic implementation of a validator class.
 * It only houses a single validate function, which accepts two JSON objects
 * representing a file to be validated and a schema to validate against, and
 * which returns a JSON object that represents validation results.
 */
export interface Validator {
    validate(object: JSON, schema?: JSON): JSON | undefined
}