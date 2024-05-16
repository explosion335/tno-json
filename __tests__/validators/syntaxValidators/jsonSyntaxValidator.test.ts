import { ValidationResult } from "../../../src/models/validationResult";
import { jsonSyntaxValidator } from "../../../src/validators/syntaxValidators/jsonSyntaxValidator"

const setup = function() {
  return new jsonSyntaxValidator();
}

const validObject = JSON.stringify({});

const validOutput: ValidationResult = {
  isValid: true
}

describe("JSON syntax validator", () => {
  test("Valid object, undefined output factory", () => {
    expect(setup().validateSyntax(validObject, undefined)).toMatchObject(validOutput);
  });

  test("Valid object, null pointer as output factory", () => {
    expect(setup().validateSyntax(validObject, null)).toMatchObject(validOutput);
  });
})