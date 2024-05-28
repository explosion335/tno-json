/*
 * A standardized interface for returning details of each step in the validation.
 */
export interface ValidationResultsModel {
  syntaxValid: boolean;
  schemaValid: boolean;
  rulesValid: boolean;
  syntaxErrors?: object[] | null;
  schemaErrors?: object[] | null;
  rulesErrors?: object[] | null;
  statusCode?: number; // Optional status code property
}