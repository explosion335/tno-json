import { AjvValidatorOutputFactory } from "../../src/outputFactories/semanticValidatorOutputFactory"

const setup = function() {
  return new AjvValidatorOutputFactory()
}

const validValidation = {
  isValid: true,
}

describe("semantic validator output factory", () => {
  test("Valid validation, undefined errors test", () => {
    expect(setup().convert(true, undefined)).toMatchObject(validValidation);
  }),

  test("Valid validation, null errors test", () => {
    expect(setup().convert(true, null)).toMatchObject(validValidation);
  })
})