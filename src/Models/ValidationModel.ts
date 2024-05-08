//An interface that models a JSON validation request.
export interface ValidationModel {
  file: object;
  schemas: object[];
  rules?: object[];
}
