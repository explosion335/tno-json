import { ValidationResult } from "../../../src/models/validationResult";
import { JsonSyntaxValidator } from "../../../src/validators/syntaxValidators/jsonSyntaxValidator";
import { invalidJsonSyntax } from "../../util/invalidJsonSyntax";
import { SyntaxValidatorOutputFactory } from "../../../src/outputFactories/syntaxValidatorOutputFactory";
import { ValidationOutputFactory } from "../../../src/outputFactories/validatorOutputFactoryInterface";

const setup = function (): JsonSyntaxValidator {
  return new JsonSyntaxValidator();
};

const validString = JSON.stringify({});

const validOutput: ValidationResult = {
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

describe("JSON syntax validator", () => {
  describe("Valid JSON syntax tests", () => {
    let mockOutputFactory: jest.Mocked<ValidationOutputFactory>;

    beforeEach(() => {
      mockOutputFactory = {
        convert: jest.fn(),
      };
    });

    test("Valid object, undefined output factory", () => {
      expect(setup().validateSyntax(validString, undefined)).toMatchObject(
        validOutput,
      );
    });

    test("Valid object, null pointer as output factory", () => {
      expect(setup().validateSyntax(validString, null)).toMatchObject(
        validOutput,
      );
    });

    test("Valid object, actual factory", () => {
      expect(
        setup().validateSyntax(validString, new SyntaxValidatorOutputFactory()),
      ).toMatchObject(validOutput);
    });

    test("Test to see that convert is called", () => {
      setup().validateSyntax(validString, mockOutputFactory);
      expect(mockOutputFactory.convert).toHaveBeenCalled();
    });

    test("Test with `__proto__` in one of the keys", () => {
      expect(
        setup().validateSyntax('{"__proto__": {"testing": true}}'),
      ).toMatchObject({
        isValid: false,
        errors: [
          { message: "The key `__proto__` is not allowed in this JSON object" },
        ],
      });
    });
  });

  describe("Invalid JSON syntax tests", () => {
    let mockOutputFactory: jest.Mocked<ValidationOutputFactory>;

    beforeEach(() => {
      mockOutputFactory = {
        convert: jest.fn(),
      };
    });
    invalidJsonSyntax.forEach((obj) => {
      test(obj.desc + ", undefined output factory", () => {
        expect(setup().validateSyntax(obj.str, undefined)).toMatchObject({
          isValid: false,
          errors: [{ message: getSyntaxError(obj.str).message }],
        });
      });
      test(obj.desc + ", null pointer as output factory", () => {
        expect(setup().validateSyntax(obj.str, null)).toMatchObject({
          isValid: false,
          errors: [{ message: getSyntaxError(obj.str).message }],
        });
      });
      test(obj.desc + ", actual factory", () => {
        expect(
          setup().validateSyntax(obj.str, new SyntaxValidatorOutputFactory()),
        ).toMatchObject({
          isValid: false,
          errors: [{ message: getSyntaxError(obj.str).message }],
        });
      });
      test("Test to see that convert is called", () => {
        setup().validateSyntax(validString, mockOutputFactory);
        expect(mockOutputFactory.convert).toHaveBeenCalled();
      });
    });
  });
});
