import Ajv2020 from "ajv/dist/2020"; // 2020-12
import Ajv2019 from "ajv/dist/2019"; // 2019-09
import Ajv, { AnySchemaObject } from "ajv"; // Draft 07
import addFormats, { FormatName } from "ajv-formats";
import draft6MetaSchema from "ajv/dist/refs/json-schema-draft-06.json";
import { AnyValidateFunction } from "ajv/dist/core";
import ajvErrors from "ajv-errors";

// Ajv config
const config = {
  // strict: true,
  strictSchema: true,
  strictTypes: true,
  strictTuples: true,
  validateFormats: true,
  allErrors: true,
  $data: true
};

// String formats
const formats: FormatName[] = ["date", "time", "date-time"];

const ajvV2020 = new Ajv2020(config);
const ajvV2019 = new Ajv2019(config);
const ajv = new Ajv(config);

ajv.addMetaSchema(draft6MetaSchema); // Include Draft 06

ajvErrors(ajvV2020);
ajvErrors(ajvV2019);
ajvErrors(ajv);
addFormats(ajvV2020, formats);
addFormats(ajvV2019, formats);
addFormats(ajv, formats);

const v2020 = "https://json-schema.org/draft/2020-12/schema";
const v2019 = "https://json-schema.org/draft/2019-09/schema";
// const draft07 = "http://json-schema.org/draft-07/schema#";
// const draft06 = "http://json-schema.org/draft-06/schema#";

/**
 * Class AjvUtil
 *
 * Contains some helpful functions for setting up
 * semantic validation using Ajv. Supports
 * all JSON schema versions except for Draft-04
 */
export class AjvUtil {
  constructor() {
    ajvV2020 = new Ajv2020(config);
    ajvV2019 = new Ajv2019(config);
    ajv = new Ajv(config);

    ajv.addMetaSchema(draft6MetaSchema); // Include Draft 06

    ajvErrors(ajvV2020);
    ajvErrors(ajvV2019);
    ajvErrors(ajv);
    addFormats(ajvV2020, ["date", "time", "date-time"]);
    addFormats(ajvV2019, ["date", "time", "date-time"]);
    addFormats(ajv, ["date", "time", "date-time"]);
  }
  /**
   * Returns the Ajv instance by looking at 'rootschema'.
   * If the rootschema does not have the field `$schema`,
   * returns (default) Ajv instance for Draft-07
   * @param rootSchema The root schema
   * @returns The required Ajv instance for the rootschema
   */
  getAjvInstance(rootSchema: AnySchemaObject): Ajv {
    if (rootSchema.$schema) {
      /* 
      Only cases for JSON schema 2020-12 and 2019-09,
      Draft-07 is the default because it is the fastest
      in most cases, and has Draft-06 included.

      */
      switch (rootSchema.$schema) {
        case v2020: {
          return ajvV2020;
        }
        case v2019: {
          return ajvV2019;
        }
      }
    }
    return ajv; // Default Ajv instance (Draft-07)
  }

  /**
   * Adds a schema object to the Ajv instance.
   * It will only add the schema if the schema
   * is not yet in the Ajv instance
   * @param ajv The Ajv instance
   * @param schema The schema to be added
   */
  addSchema(ajv: Ajv, schema: AnySchemaObject) {
    const schemaId = this.getSchemaId(schema);
    if (schemaId && !ajv.getSchema(schemaId)) {
      ajv.addSchema(schema); // Only add the schema if it isn't already included
    }
  }

  /**
   * Removes all schemas from the given Ajv instance
   * @param ajv The Ajv instance
   */
  static removeAllSchemas(ajv: Ajv) {
    ajv.removeSchema();
  }

  /**
   * Removes all schemas from the given Ajv instance
   * @param ajv The Ajv instance
   */
  static removeAllSchemas(ajv: Ajv) {
    ajv.removeSchema();
  }

  /**
   * Returns the `$id` field of the schema.
   *
   * Using this function instead of accessing
   * `schema.$id` directly is recommended, due
   * to changes between JSON schemas Draft-04 and
   * later versions
   * @param schema The schema object
   * @returns The value of the `$id` field
   */
  getSchemaId(schema: AnySchemaObject): string | undefined {
    return schema.$id;
  }

  /**
   * Returns the validate function of the rootschema.
   *
   * If the rootschema is already stored in the Ajv
   * instance, it would throw an error
   * on `ajv.compile(rootschema)`.
   * @param ajv The Ajv instance
   * @param rootSchema The rootschema
   * @returns The validate function of the rootschema
   */
  getValidateFunction(
    ajv: Ajv,
    rootSchema: AnySchemaObject,
  ): AnyValidateFunction<unknown> {
    const rootId = this.getSchemaId(rootSchema);
    if (rootId) {
      const validateFunction = ajv.getSchema(rootId);
      if (validateFunction) return validateFunction; // Ajv instance contains rootschema
    }
    return ajv.compile(rootSchema); // Ajv instance does not contain rootschema
  }
}
