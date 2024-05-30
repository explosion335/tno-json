import { AjvSemanticValidator } from "../../../src/validators/semanticValidators/ajvSemanticValidator";
import { ValidationOutputFactory } from "../../../src/outputFactories/validatorOutputFactoryInterface";
import GeneralSchema from "../../util/testSchemas/generalSchema.json";
import PlanningAssignment from "../../util/testSchemas/planningAssignment.json";
import declareEachInvalidJSONGeneralSchema from "../../util/testObjects/generalSchema/invalidObjects";
import declareEachValidJSONGeneralSchema from "../../util/testObjects/generalSchema/validObjects";
import declareEachInvalidJSONPlanningAssignment from "../../util/testObjects/planningAssignment/invalidObjects";
import declareEachJSONPlanningAssignment from "../../util/testObjects/planningAssignment/validObjects";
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

  describe("Testing a general Ajv schema against objects", () => {
    describe("Invalid objects", () => {
      const objects = declareEachInvalidJSONGeneralSchema();
      Object.keys(objects).forEach((key) => {
        test("Invalid object against general schema, " + key, () => {
          const result = setup().validateSemantics(objects[key], [
            GeneralSchema,
          ] as SchemaObject[]);
          expect(result).toBeDefined();
          expect(result.isValid).toEqual(false);
          expect(result.errors).toBeDefined();
          expect(result.errors?.length).toBeGreaterThanOrEqual(1);
        });
      });
    });

    describe("Valid objects", () => {
      const objects = declareEachValidJSONGeneralSchema();
      Object.keys(objects).forEach((key) => {
        test("Valid object against general schema, " + key, () => {
          const result = setup().validateSemantics(objects[key], [
            GeneralSchema,
          ] as SchemaObject[]);
          expect(result).toBeDefined();
          expect(result.isValid).toEqual(true);
          expect(result.errors).toBeNull();
        });
      });
    });
  });

  describe("Testing the planning assignment schema agains objects", () => {
    describe("Invalid objects", () => {
      const objects = declareEachInvalidJSONPlanningAssignment();
      Object.keys(objects).forEach((key) => {
        test(
          "Invalid object against planning assignment schema, " + key,
          () => {
            const result = setup().validateSemantics(objects[key], [
              PlanningAssignment,
            ] as SchemaObject[]);
            console.log(result.errors);
            expect(result).toBeDefined();
            expect(result.isValid).toEqual(false);
            expect(result.errors).toBeDefined();
            expect(result.errors?.length).toBeGreaterThanOrEqual(1);
          },
        );
      });
    });

    describe("Valid objects", () => {
      const objects = declareEachJSONPlanningAssignment();
      Object.keys(objects).forEach((key) => {
        test("Valid object against planning assignment schema, " + key, () => {
          const result = setup().validateSemantics(objects[key], [
            PlanningAssignment,
          ] as SchemaObject[]);
          expect(result).toBeDefined();
          expect(result.isValid).toEqual(true);
          expect(result.errors).toBeNull();
        });
      });
    });
  });

  describe("Testing the planning assignment schema agains objects", () => {
    describe("Invalid objects", () => {
      const objects = declareEachInvalidJSONPlanningAssignment();
      Object.keys(objects).forEach((key) => {
        test(
          "Invalid object against planning assignment schema, " + key,
          () => {
            const result = setup().validateSemantics(objects[key], [
              PlanningAssignment,
            ] as SchemaObject[]);
            expect(result).toBeDefined();
            expect(result.isValid).toEqual(false);
            expect(result.errors).toBeDefined();
            expect(result.errors?.length).toBeGreaterThanOrEqual(1);
          },
        );
      });
    });

    describe("Valid objects", () => {
      const objects = declareEachJSONPlanningAssignment();
      Object.keys(objects).forEach((key) => {
        test("Valid object against planning assignment schema, " + key, () => {
          const result = setup().validateSemantics(objects[key], [
            PlanningAssignment,
          ] as SchemaObject[]);
          expect(result).toBeDefined();
          expect(result.isValid).toEqual(true);
          expect(result.errors).toBeNull();
        });
      });
    });
  });

  describe("Testing a general Ajv schema against objects with actual outputFactories", () => {
    describe("Invalid objects", () => {
      const objects = declareEachInvalidJSONGeneralSchema();
      Object.keys(objects).forEach((key) => {
        test("Invalid object against general schema, " + key, () => {
          const result = setup().validateSemantics(
            objects[key],
            [GeneralSchema] as SchemaObject[],
            new AjvValidatorOutputFactory(),
          );
          expect(result).toBeDefined();
          expect(result.isValid).toEqual(false);
          expect(result.errors).toBeDefined();
          expect(result.errors?.length).toBeGreaterThanOrEqual(1);
        });
      });
    });

    describe("Valid objects", () => {
      const objects = declareEachValidJSONGeneralSchema();
      Object.keys(objects).forEach((key) => {
        test("Valid object against general schema, " + key, () => {
          const result = setup().validateSemantics(
            objects[key],
            [GeneralSchema] as SchemaObject[],
            new AjvValidatorOutputFactory(),
          );
          expect(result).toBeDefined();
          expect(result.isValid).toEqual(true);
          expect(result.errors).toBeNull();
        });
      });
    });
  });
});
