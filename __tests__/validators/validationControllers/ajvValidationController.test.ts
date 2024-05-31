import { InvalidRequestModel } from "../../../src/models/invalidRequestModel";
import { ValidationResultsModel } from "../../../src/models/validationResultsModel";
import { AjvValidationController } from "../../../src/validators/validatorControllers/ajvValidationController";

describe("Ajv Validation Controller tests", () => {
  let controller: AjvValidationController;
  beforeEach(() => {
    controller = new AjvValidationController();
    expect(controller.getStatusCode()).toBe(200);
  })
  
  test("Invalid schema, syntax error", () => {
    const schemas = ["{,}"];
    const result = controller.validate(JSON.stringify(null), schemas, null) as InvalidRequestModel;
    expect(result).toBeDefined();
    expect(result.status).toBe(400);
    expect(result.message).toBeDefined();
    expect(result.error).toBeDefined();
    expect(controller.getStatusCode()).toBe(400);
  });
  
  test("Invalid schema, schema error", () => {
    const schemas = [JSON.stringify({unknown: true})];
    const result = controller.validate(JSON.stringify(null), schemas, null) as InvalidRequestModel;
    expect(result).toBeDefined();
    expect(result.status).toBe(400);
    expect(result.message).toBeDefined();
    expect(controller.getStatusCode()).toBe(400);
  });
  
  test("Invalid file, syntax error", () => {
    const schemas = [JSON.stringify({type: "object"})];
    const result = controller.validate("{\"test\":}", schemas, null) as ValidationResultsModel;
    expect(result).toBeDefined();
    expect(result.rulesValid).toBe(true);
    expect(result.syntaxValid).toBe(false);
    expect(result.schemaValid).toBe(true);
    expect(result.syntaxErrors).toBeDefined();
    expect(result.syntaxErrors?.length).toBeGreaterThan(0);
    expect(controller.getStatusCode()).toBe(200);
  });
  
  test("file does not comply to schema", () => {
    const schemas = [JSON.stringify({type: "object"})];
    const result = controller.validate(JSON.stringify(12.34), schemas, null) as ValidationResultsModel;
    expect(result).toBeDefined();
    expect(result.rulesValid).toBe(true);
    expect(result.syntaxValid).toBe(true);
    expect(result.schemaValid).toBe(false);
    expect(result.schemaErrors).toBeDefined();
    expect(result.schemaErrors?.length).toBeGreaterThan(0);
    expect(controller.getStatusCode()).toBe(200);
  });
});