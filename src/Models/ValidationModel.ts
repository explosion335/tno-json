//An interface that models a JSON validation request.
export interface ValidationModel {
  JSONDocument: JSON;
  JSONSchema: [JSON];
  businessRules: [JSON];
}
