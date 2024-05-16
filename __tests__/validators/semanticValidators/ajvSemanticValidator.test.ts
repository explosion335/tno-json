import { AjvSemanticValidator } from "../../../src/validators/semanticValidators/ajvSemanticValidator"
import {ValidationOutputFactory} from "../../../src/outputFactories/validatorOutputFactoryInterface"

const setup = function() {
  return new AjvSemanticValidator();
}

describe("Ajv semantic validator tests", () => {
  let mockOutputFactory: jest.Mocked<ValidationOutputFactory>;
  let object : jest.Mock;
  beforeEach(() => {
    object = jest.fn();
    mockOutputFactory = {
      convert: jest.fn(),
    };
  });

  test("Test to see that convert is called", ()=> {
    setup().validateSemantics(object, [], mockOutputFactory);
    expect(mockOutputFactory.convert).toHaveBeenCalled();
  });
})