export interface ValidationResult {
    isValid: boolean,
    errors?: object[] | null,
    warns?: object[] | null
}
