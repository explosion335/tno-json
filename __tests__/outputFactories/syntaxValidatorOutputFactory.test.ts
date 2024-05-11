import { SyntaxValidatorOutputFactory } from "../../src/outputFactories/syntaxValidatorOutputFactory"

const setup = function() {
  return new SyntaxValidatorOutputFactory();
};

const validValidation = {
  isValid: true
};

const invalidValidation = {
  isValid: false
};

describe("syntax validator output factory", () => {
  test("Valid validation, undefined errors test", () => {
    expect(setup().convert(true, undefined)).toMatchObject(validValidation);
  });

  test("Valid validation, null errors test", () => {
    expect(setup().convert(true, null)).toMatchObject(validValidation);
  });

  test("Invalid validation, undefined errors test", () => {
    expect(setup().convert(false, undefined)).toMatchObject(invalidValidation);
  });

  test("Invalid validation, null errors test", () => {
    expect(setup().convert(false, null)).toMatchObject(invalidValidation);
  });
})