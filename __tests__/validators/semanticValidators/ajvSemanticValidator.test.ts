import { AjvSemanticValidator } from "../../../src/validators/semanticValidators/ajvSemanticValidator";
import { ValidationOutputFactory } from "../../../src/outputFactories/validatorOutputFactoryInterface";
import { ValidationResult } from "../../../src/models/validationResult";
import { createSchema } from "../../util/createAjvSchema";
import { SchemaObject } from "ajv";
import { AjvValidatorOutputFactory } from "../../../src/outputFactories/ajvValidatorOutputFactory";

const setup = function () {
  return new AjvSemanticValidator();
};

const validOutput: ValidationResult = {
  isValid: true,
};

describe("Ajv semantic validator tests", () => {
  let mockOutputFactory: jest.Mocked<ValidationOutputFactory>;
  let object: jest.Mock;
  beforeEach(() => {
    object = jest.fn();
    mockOutputFactory = {
      convert: jest.fn(),
    };
  });

  test("Test with 0 schemas", () => {
    expect(setup().validateSemantics(object, [])).toMatchObject(validOutput);
  });

  test("Test with 1, empty schema", () => {
    expect(
      setup().validateSemantics(object, [createSchema() as SchemaObject]),
    ).toMatchObject(validOutput);
  });

  test("Test with more than 1 empty schemas", () => {
    const schemas: SchemaObject[] = [];
    const numSchemas = 3;
    for (let i = 0; i < numSchemas; i++) {
      schemas.push(createSchema() as SchemaObject);
    }
    expect(setup().validateSemantics(object, schemas)).toMatchObject(
      validOutput,
    );
  });

  test("Test to see that convert is called", () => {
    setup().validateSemantics(object, [], mockOutputFactory);
    expect(mockOutputFactory.convert).toHaveBeenCalled();
  });
});
