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

const getNumOfSchemas = function(ajv: Ajv): number {
  return Object.keys(ajv.schemas).length;
}

const schemaId2020 = "https://json-schema.org/draft/2020-12/schema";
const schemaId2019 = "https://json-schema.org/draft/2019-09/schema";
const schemaIddraft07 = "http://json-schema.org/draft-07/schema#";
const schemaIddraft06 = "http://json-schema.org/draft-06/schema#";
const schemaIddraft04 = "http://json-schema.org/draft-04/schema#";

describe("Ajv Util", () => {
  describe("Ajv instance getter", () => {
    test("Get Ajv Instance V2020-12", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaId2020))).toBeInstanceOf(Ajv2020);
    });
    
    test("Get Ajv Instance V2019", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaId2019))).toBeInstanceOf(Ajv2019);
    });
    
    test("Get Ajv Instance Draft 07", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaIddraft07))).toBeInstanceOf(Ajv);
    });
    
    test("Get Ajv Instance Draft 06", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaIddraft06))).toBeInstanceOf(Ajv);
    });
    
    test("Get Ajv Instance Draft 04", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaIddraft04))).toBeInstanceOf(Ajv);
    });
  });

  describe("Add schema method", () => {
    describe("JSON Schema 2020-12", () => {
      let ajv: Ajv2020;
      let numSchemasBefore: number;

      beforeEach(() => {
        ajv = new Ajv2020();
        numSchemasBefore = getNumOfSchemas(ajv);
      });

      test("Add schema without $id", () => {
        AjvUtil.addSchema(ajv, createSchema(schemaId2020));
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add schema with $id", () => {
        AjvUtil.addSchema(ajv, createSchema(schemaId2020, "http://testing.org/foo"));
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
      })
    })
  })

})