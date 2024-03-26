import { ajvValidatorOutput, VALID_OBJECT } from "../../src/validatorOutputFactories/ajvValidatorOutput"

const factory = new ajvValidatorOutput();

describe("Ajv validator output tests", () => {
  test("(null, false) arguments", () => {
    const output = factory.convert(null, false);
    expect(output).toBe(null);
  });

  test("(null, true) arguments", () => {
    const output = factory.convert(null, true);
    expect(output).toBe(VALID_OBJECT);
  });

  test("(undefined, false) arguments", () => {
    const output = factory.convert(undefined, false);
    expect(output).toBe(null);
  });

  test("(undefined, true) arguments", () => {
    const output = factory.convert(undefined, true);
    expect(output).toBe(VALID_OBJECT);
  });

  test("([], false) arguments", () => {
    const output = factory.convert([], false);
    console.log(output);
    expect(output).toStrictEqual([]);
  });

  test("([], true) arguments", () => {
    const output = factory.convert([], true);
    expect(output).toBe(VALID_OBJECT);
  });

})