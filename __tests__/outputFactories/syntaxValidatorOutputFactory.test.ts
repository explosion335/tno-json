import {
  ErrorDetails,
  SyntaxValidatorOutputFactory,
} from "../../src/outputFactories/SyntaxValidatorOutputFactory";
import { JsonSyntaxValidatorData } from "../../src/validators/syntaxValidators/jsonSyntaxValidator";
import { invalidJsonSyntax } from "../util/invalidJsonSyntax";

const setup = function () {
  return new SyntaxValidatorOutputFactory();
};

const validValidation = {
  isValid: true,
};

const getSyntaxError = function (str: string): SyntaxError {
  try {
    JSON.parse(str);
  } catch (e) {
    if (e instanceof SyntaxError) {
      return e;
    }
  }
  return new SyntaxError("Default syntax error");
};

const createValidationData = function (
  e: SyntaxError,
  str: string,
): JsonSyntaxValidatorData {
  return {
    error: e,
    json: str,
  };
};

describe("syntax validator output factory", () => {
  describe("Valid validation", () => {
    test("Valid validation, undefined errors test", () => {
      expect(setup().convert(true, undefined)).toMatchObject(validValidation);
    });

    test("Valid validation, null errors test", () => {
      expect(setup().convert(true, null)).toMatchObject(validValidation);
    });
  });

  describe("Invalid validation", () => {
    invalidJsonSyntax.forEach((obj) => {
      test(obj.desc, () => {
        const output = setup().convert(
          false,
          createValidationData(getSyntaxError(obj.str), obj.str),
        );
        expect(output.isValid).toBe(false);
        expect(output.errors).toBeDefined();
        expect(output.errors).toHaveLength(1);
        const errors = output.errors as ErrorDetails[];
        errors.forEach((e) => {
          // We must check each field independently
          if (e.colNumber) expect(e.colNumber).toBeGreaterThan(0);
          if (e.lineNumber) expect(e.lineNumber).toBeGreaterThan(0);
          expect(e.errorMessage).toBeDefined();
        });
      });
    });
  });
});
