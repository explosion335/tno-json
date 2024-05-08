import { ValidationResult } from "../../Models/validationResult";

export interface AjvValidationResult extends ValidationResult {
  errors?: object[];
  warns?: object[];
}
