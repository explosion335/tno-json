import Ajv, { AnySchemaObject } from "ajv"
import { AjvUtil } from "../../../src/validators/semanticValidators/ajvUtil"
import Ajv2020 from "ajv/dist/2020";
import Ajv2019 from "ajv/dist/2019";

const createSchema = function(schemaVersion: string, id?: string): AnySchemaObject {
  return {
    $schema: schemaVersion,
    $id: id
  } as AnySchemaObject
}

describe("Ajv Util", () => {
  describe("Ajv instance getter", () => {
    test("Get Ajv Instance V2020-12", () => {
      expect(AjvUtil.getAjvInstance(createSchema("https://json-schema.org/draft/2020-12/schema"))).toBeInstanceOf(Ajv2020);
    });
    
    test("Get Ajv Instance V2019", () => {
      expect(AjvUtil.getAjvInstance(createSchema("https://json-schema.org/draft/2019-09/schema"))).toBeInstanceOf(Ajv2019);
    });
    
    test("Get Ajv Instance Draft 07", () => {
      expect(AjvUtil.getAjvInstance(createSchema("http://json-schema.org/draft-07/schema#"))).toBeInstanceOf(Ajv);
    });
    
    test("Get Ajv Instance Draft 06", () => {
      expect(AjvUtil.getAjvInstance(createSchema("http://json-schema.org/draft-06/schema#"))).toBeInstanceOf(Ajv);
    });
    
    test("Get Ajv Instance Draft 04", () => {
      expect(AjvUtil.getAjvInstance(createSchema("http://json-schema.org/draft-04/schema#"))).toBeInstanceOf(Ajv);
    });
  });

  describe("Add schema method", () => {
    describe("JSON Schema 2020-12", () => {
      
    })
  })

})