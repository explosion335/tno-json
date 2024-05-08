export interface ValidationResultsModel {
  syntaxValid: boolean,
  schemaValid: boolean,
  rulesValid: boolean,
  syntaxErrors?: object[],
  schemaErrors?: SchemaErrors,
  rulesErrors?: object[],
}

export interface SchemaErrors {
  errors: object[],
  warns: object[]
}