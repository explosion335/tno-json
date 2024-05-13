/*
 * A standardized interface for returning details of the validation as a whole.
 */
export interface ValidationResult {
    isValid: boolean,
    errors?: object[] | null,
    warns?: object[] | null
}
