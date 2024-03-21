export interface Validator {
    validate(object: JSON, schema?: JSON): JSON | undefined
}