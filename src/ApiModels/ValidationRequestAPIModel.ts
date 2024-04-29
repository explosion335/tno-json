//A class that models the body of a validation request, which would contain
//documents to be validated, schemas and business rule files.
export class ValidationRequestAPIModel {
  JSONDocument: JSON;
  JSONSchema: [JSON];
  businessRules: [JSON];

  //A constructor that allows us to easily initialize a ValidationRequestAPIModel
  //object.
  constructor(document: JSON, schemas: [JSON], rules: [JSON]) {
    this.JSONDocument = document;
    this.JSONSchema = schemas;
    this.businessRules = rules;
  }
}
