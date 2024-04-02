export class ValidationRequestAPIModel {
  JSONDocument: JSON;
  JSONSchema: [JSON];
  BusinessRules: [JSON];

  constructor(document: JSON, schemas: [JSON], rules: [JSON]) {
    this.JSONDocument = document;
    this.JSONSchema = schemas;
    this.BusinessRules = rules;
  }
}
