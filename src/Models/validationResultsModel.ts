export interface ValidationResultsModel {
  syntaxValid: boolean,
  schemaValid: boolean,
  rulesValid: boolean,
  syntaxErrors?: object[] | null,
  schemaErrors?: object[] | null,
  rulesErrors?: object[] | null,
}