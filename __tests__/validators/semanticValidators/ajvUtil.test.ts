import Ajv, { Schema } from "ajv";
import { AjvUtil } from "../../../src/validators/semanticValidators/ajvUtil";
import Ajv2020 from "ajv/dist/2020";
import Ajv2019 from "ajv/dist/2019";
import ajvErrors from "ajv-errors";
import addFormats from "ajv-formats";
import draft6MetaSchema from "ajv/dist/refs/json-schema-draft-06.json";
import { createSchema } from "../../util/createAjvSchema";

const getNumOfSchemas = function (ajv: Ajv): number {
  return Object.keys(ajv.schemas).length;
};

const config = {
  strict: true,
  allErrors: true,
};

const schemaId2020 = "https://json-schema.org/draft/2020-12/schema";
const schemaId2019 = "https://json-schema.org/draft/2019-09/schema";
const schemaIdDraft07 = "http://json-schema.org/draft-07/schema#";
const schemaIdDraft06 = "http://json-schema.org/draft-06/schema#";
const schemaIdDraft04 = "http://json-schema.org/draft-04/schema#";

const schemaIdArray = [
  schemaId2020,
  schemaId2019,
  schemaIdDraft07,
  schemaIdDraft06,
  schemaIdDraft04,
];

describe("Ajv Util", () => {
  describe("Ajv instance getter", () => {
    test("Get Ajv Instance V2020-12", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaId2020))).toBeInstanceOf(
        Ajv2020,
      );
    });

    test("Get Ajv Instance V2019", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaId2019))).toBeInstanceOf(
        Ajv2019,
      );
    });

    test("Get Ajv Instance Draft 07", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaIdDraft07))).toBeInstanceOf(
        Ajv,
      );
    });

    test("Get Ajv Instance Draft 06", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaIdDraft06))).toBeInstanceOf(
        Ajv,
      );
    });

    test("Get Ajv Instance Draft 04", () => {
      expect(AjvUtil.getAjvInstance(createSchema(schemaIdDraft04))).toBeInstanceOf(
        Ajv,
      );
    });
  });

  describe("Add schema method", () => {
    describe("JSON Schema V2020-12", () => {
      let ajv: Ajv2020;
      let numSchemasBefore: number;

      beforeEach(() => {
        ajv = new Ajv2020(config);
        ajvErrors(ajv);
        addFormats(ajv);
        numSchemasBefore = getNumOfSchemas(ajv);
      });

      test("Add schema without $schema and $id", () => {
        AjvUtil.addSchema(ajv, createSchema());
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add schema with only $id", () => {
        AjvUtil.addSchema(ajv, createSchema(undefined, "http://testing.org/foo"));
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
      });

      test("Add multiple schemas without $schema and $id", () => {
        const numSchemas = 3;
        for (let i = 0; i < numSchemas; i++) {
          AjvUtil.addSchema(ajv, createSchema());
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
        }
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add multiple schemas with only $id", () => {
        const numSchemas = 3;
        for (let i = 0; i < numSchemas; i++) {
          AjvUtil.addSchema(
            ajv,
            createSchema(undefined, "http://testing.org/foo/" + i),
          );
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + i + 1);
        }
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + numSchemas);
      });

      schemaIdArray.forEach((schemaId) => {
        test("Add schema without $id, " + schemaId, () => {
          AjvUtil.addSchema(ajv, createSchema(schemaId));
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
        });

        if (schemaId == schemaId2020) {
          test("Add schema with $schema and $id, " + schemaId, () => {
            AjvUtil.addSchema(
              ajv,
              createSchema(schemaId, "http://testing.org/foo"),
            );
            expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
          });
        } else {
          test("Add invalid schema with $id, " + schemaId, () => {
            expect(() =>
              AjvUtil.addSchema(
                ajv,
                createSchema(schemaId, "http://testing.org/foo"),
              ),
            ).toThrow(Error);
            expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
          });
        }
      });
    });

    describe("JSON Schema V2019-09", () => {
      let ajv: Ajv2019;
      let numSchemasBefore: number;

      beforeEach(() => {
        ajv = new Ajv2019(config);
        ajvErrors(ajv);
        addFormats(ajv);
        numSchemasBefore = getNumOfSchemas(ajv);
      });

      test("Add schema without $schema and $id", () => {
        AjvUtil.addSchema(ajv, createSchema());
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add schema with only $id", () => {
        AjvUtil.addSchema(ajv, createSchema(undefined, "http://testing.org/foo"));
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
      });

      test("Add multiple schemas without $schema and $id", () => {
        const numSchemas = 3;
        for (let i = 0; i < numSchemas; i++) {
          AjvUtil.addSchema(ajv, createSchema());
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
        }
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add multiple schemas with only $id", () => {
        const numSchemas = 3;
        for (let i = 0; i < numSchemas; i++) {
          AjvUtil.addSchema(
            ajv,
            createSchema(undefined, "http://testing.org/foo/" + i),
          );
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + i + 1);
        }
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + numSchemas);
      });

      schemaIdArray.forEach((schemaId) => {
        test("Add schema without $id, " + schemaId, () => {
          AjvUtil.addSchema(ajv, createSchema(schemaId));
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
        });

        if (schemaId == schemaId2019) {
          test("Add schema with $id, " + schemaId, () => {
            AjvUtil.addSchema(
              ajv,
              createSchema(schemaId, "http://testing.org/foo"),
            );
            expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
          });
        } else {
          test("Add invalid schema with $id, " + schemaId, () => {
            expect(() =>
              AjvUtil.addSchema(
                ajv,
                createSchema(schemaId, "http://testing.org/foo"),
              ),
            ).toThrow(Error);
            expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
          });
        }
      });
    });

    describe("JSON Schema Draft-07, Draft-06 and Draft-04", () => {
      let ajv: Ajv;
      let numSchemasBefore: number;

      beforeEach(() => {
        ajv = new Ajv(config);
        ajv.addMetaSchema(draft6MetaSchema);
        ajvErrors(ajv);
        addFormats(ajv);
        numSchemasBefore = getNumOfSchemas(ajv);
      });

      test("Add schema without $schema and $id", () => {
        AjvUtil.addSchema(ajv, createSchema());
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add schema with only $id", () => {
        AjvUtil.addSchema(ajv, createSchema(undefined, "http://testing.org/foo"));
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
      });

      test("Add multiple schemas without $schema and $id", () => {
        const numSchemas = 3;
        for (let i = 0; i < numSchemas; i++) {
          AjvUtil.addSchema(ajv, createSchema());
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
        }
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
      });

      test("Add multiple schemas with only $id", () => {
        const numSchemas = 3;
        for (let i = 0; i < numSchemas; i++) {
          AjvUtil.addSchema(
            ajv,
            createSchema(undefined, "http://testing.org/foo/" + i),
          );
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + i + 1);
        }
        expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + numSchemas);
      });

      schemaIdArray.forEach((schemaId) => {
        test("Add schema without $id, " + schemaId, () => {
          AjvUtil.addSchema(ajv, createSchema(schemaId));
          expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
        });

        if (schemaId == schemaIdDraft07 || schemaId == schemaIdDraft06) {
          test("Add schema with $id, " + schemaId, () => {
            AjvUtil.addSchema(
              ajv,
              createSchema(schemaId, "http://testing.org/foo"),
            );
            expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore + 1);
          });
        } else {
          test("Add invalid schema with $id, " + schemaId, () => {
            expect(() =>
              AjvUtil.addSchema(
                ajv,
                createSchema(schemaId, "http://testing.org/foo"),
              ),
            ).toThrow(Error);
            expect(getNumOfSchemas(ajv)).toEqual(numSchemasBefore);
          });
        }
      });
    });
  });

  describe("Remove all schemas function", () => {
    let ajv: Ajv;
    beforeEach(() => {
      ajv = new Ajv();
    });

    test("Adding 1 schema and removing all schemas", () => {
      ajv.addSchema(createSchema(undefined, "https://org.testing.nl/test1"));
      const numSchemasBefore = getNumOfSchemas(ajv);
      AjvUtil.removeAllSchemas(ajv);
      expect(getNumOfSchemas(ajv)).toBeLessThan(numSchemasBefore);
    });

    test("Adding 2 schemas and removing all schemas", () => {
      ajv.addSchema(createSchema(undefined, "https://org.testing.nl/test1"));
      ajv.addSchema(createSchema(undefined, "https://org.testing.nl/test2"));
      const numSchemasBefore = getNumOfSchemas(ajv);
      AjvUtil.removeAllSchemas(ajv);
      expect(getNumOfSchemas(ajv)).toBeLessThan(numSchemasBefore);
    });
  })

  describe("Schema $id getter", () => {
    test("Schema without $id", () => {
      const schema = createSchema();
      expect(AjvUtil.getSchemaId(schema)).toBeUndefined();
    });

    test("Schema with $id", () => {
      const id = "http://testing.org/foo";
      const schema = createSchema(undefined, id);
      expect(AjvUtil.getSchemaId(schema)).toEqual(id);
    });
  });

  describe("Validate function getter", () => {
    let ajv: Ajv;
    beforeEach(() => {
      ajv = new Ajv();
    });

    test("Schema not in Ajv", () => {
      expect(AjvUtil.getValidateFunction(ajv, createSchema() as Schema)).toBeInstanceOf(
        Function,
      );
    });

    test("Schema in Ajv", () => {
      const schema = createSchema(undefined, "http://testing.org/foo");
      ajv.addSchema(schema);
      expect(AjvUtil.getValidateFunction(ajv, schema as Schema)).toBeInstanceOf(Function);
    });
  });
});
