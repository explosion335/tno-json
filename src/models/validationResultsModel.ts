/*
 * Interface for returning the data of a 200 response to the user
 */
export interface ValidationResultsModel {
  syntaxValid: boolean;
  schemaValid: boolean;
  rulesValid: boolean;
  syntaxErrors?: object[] | null;
  schemaErrors?: object[] | null;
  rulesErrors?: object[] | null;
  statusCode?: number; // Optional
}