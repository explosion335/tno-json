import { ValidationResult } from "../../../src/models/validationResult";
import { jsonSyntaxValidator } from "../../../src/validators/syntaxValidators/jsonSyntaxValidator"
import { invalidJsonSyntax } from "../../invalidJsonSyntax";

const setup = function(): jsonSyntaxValidator {
  return new jsonSyntaxValidator();
}

const validString = JSON.stringify({});

const validOutput: ValidationResult = {
  isValid: true
}

const getSyntaxError = function(str: string): SyntaxError {
  try {
    JSON.parse(str);
  } catch(e) {
    if (e instanceof SyntaxError) {
      return e;
    }
  }
  return new SyntaxError("Default syntax error");
}

describe("JSON syntax validator", () => {
  describe("Valid JSON syntax tests", () => {
    test("Valid object, undefined output factory", () => {
      expect(setup().validateSyntax(validString, undefined)).toMatchObject(validOutput);
    });
  
    test("Valid object, null pointer as output factory", () => {
      expect(setup().validateSyntax(validString, null)).toMatchObject(validOutput);
    });
  });

  describe("Invalid JSON syntax tests", () => {
    invalidJsonSyntax.forEach(obj => {
      test(obj.desc + ", undefined output factory", () => {
        expect(setup().validateSyntax(obj.str, undefined)).toMatchObject({ isValid: false, errors: [getSyntaxError(obj.str).message]});
      });
      test(obj.desc + ", null pointer as output factory", () => {
        expect(setup().validateSyntax(obj.str, null)).toMatchObject({ isValid: false, errors: [getSyntaxError(obj.str).message]});
      });
    });
  });
})