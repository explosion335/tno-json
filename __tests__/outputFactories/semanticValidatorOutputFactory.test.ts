import { AjvValidatorOutputFactory } from "../../src/outputFactories/ajvValidatorOutputFactory";

const setup = function () {
  return new AjvValidatorOutputFactory();
};

const getError = function (name?: string): Error {
  return new Error(name || "Test");
};

const validValidation = {
  isValid: true,
};

const invalidValidation = {
  isValid: false,
};

describe("semantic validator output factory", () => {
  test("Valid validation, undefined errors test", () => {
    expect(setup().convert(true, undefined)).toMatchObject(validValidation);
  });

  test("Valid validation, null errors test", () => {
    expect(setup().convert(true, null)).toMatchObject(validValidation);
  });

  test("Valid validation, empty errors array test", () => {
    expect(setup().convert(true, [])).toMatchObject(validValidation);
  });

  test("Invalid validation, undefined errors test", () => {
    expect(setup().convert(false, undefined)).toMatchObject(invalidValidation);
  });

  test("Invalid validation, null errors test", () => {
    expect(setup().convert(false, null)).toMatchObject(invalidValidation);
  });

  test("Invalid validation, empty errors array test", () => {
    expect(setup().convert(false, [])).toMatchObject(invalidValidation);
  });

  test("Valid validation, with error test", () => {
    const error = getError();
    expect(setup().convert(true, error)).toMatchObject({
      isValid: true,
      errors: [{ type: error.name, message: error.message }],
    });
  });

  test("Invalid validation, with error test", () => {
    const error = getError();
    expect(setup().convert(false, error)).toMatchObject({
      isValid: false,
      errors: [{ type: error.name, message: error.message}]
    });
  });
});
