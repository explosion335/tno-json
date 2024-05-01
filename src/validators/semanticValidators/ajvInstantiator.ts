import Ajv2020 from "ajv/dist/2020";
import Ajv2019 from "ajv/dist/2019";
import Ajv, { AnySchemaObject } from "ajv";      // Draft 07
import addFormats from "ajv-formats";
import draft6MetaSchema from "ajv/dist/refs/json-schema-draft-06.json";

const config = {
    allErrors: true
}

const ajvV2020 = new Ajv2020(config);
const ajvV2019 = new Ajv2019(config);
const ajv = new Ajv(config);

ajv.addMetaSchema(draft6MetaSchema);            // Include Draft 06 

addFormats(ajvV2020);
addFormats(ajvV2019);
addFormats(ajv);

const v2020 = "https://json-schema.org/draft/2020-12/schema";
const v2019 = "https://json-schema.org/draft/2019-09/schema";
// const draft07 = "http://json-schema.org/draft-07/schema#";
// const draft06 = "http://json-schema.org/draft-06/schema#";


export class AjvInstantiator {
  static getAjvInstance(rootSchema: AnySchemaObject): Ajv {
    if (rootSchema.$schema) {
      const schema: string = rootSchema.$schema;
      switch(schema) {
        case v2020: {
          return ajvV2020;
        }
        case v2019: {
          return ajvV2019;
        }
      }
    }
    return ajv;
  }
}