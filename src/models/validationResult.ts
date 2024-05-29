/*
 * A standardized interface for returning details of a validation process.
 */
export interface ValidationResult {
  isValid: boolean;
  errors?: object[] | null;
  statusCode?: number;
}
