import request  from "supertest";
import app from "../src/app";

import GeneralSchema from "./util/testSchemas/generalSchema.json";
import PlanningAssignment from "./util/testSchemas/planningAssignment.json";
import declareEachInvalidJSONGeneralSchema from "./util/testObjects/generalSchema/invalidObjects";
import declareEachValidJSONGeneralSchema from "./util/testObjects/generalSchema/validObjects";
import declareEachInvalidJSONPlanningAssignment from "./util/testObjects/planningAssignment/invalidObjects";
import declareEachJSONPlanningAssignment from "./util/testObjects/planningAssignment/validObjects";

const callApi = async function(payload: object) {
  return await request(app).post("/validate").send(payload).set('Content-Type', 'application/json').set('Accept', 'application/json');
}

describe("Test app.ts", () => {
  test("Getting root of API", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
  });

  test("Null rules value", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [],
      rules: null
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });

  test("Undefined rules value", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [],
      rules: undefined
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });
  
  test("0 schemas, null object as file", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, true object as file", async () => {
    const payload = {
      file: JSON.stringify(true),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, false object as file", async () => {
    const payload = {
      file: JSON.stringify(false),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, integer object as file", async () => {
    const payload = {
      file: JSON.stringify(123),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, number object as file", async () => {
    const payload = {
      file: JSON.stringify(12.34),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, string object as file", async () => {
    const payload = {
      file: JSON.stringify("testing"),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, empty array object as file", async () => {
    const payload = {
      file: JSON.stringify([]),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, array object as file", async () => {
    const payload = {
      file: JSON.stringify([1, 2, 3]),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, empty object as file", async () => {
    const payload = {
      file: JSON.stringify({}),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("0 schemas, object as file", async () => {
    const payload = {
      file: JSON.stringify({test: true}),
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
    expect(res.body.syntaxValid).toBe(true);
    expect(res.body.schemaValid).toBe(true);
    expect(res.body.rulesValid).toBe(true);
  });
  
  test("Null as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify(null)],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });
  
  test("True as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify(true)],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });
  
  test("False as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify(false)],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });
  
  test("Integer as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify(123)],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });
  
  test("Number as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify(12.34)],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });
  
  test("String as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify("testing")],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });

  test("Empty array as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify([])],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });

  test("Array as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify([1, 2, 3])],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });

  test("Empty object as schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify({})],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });
  
  test("Unknown keyword in schema", async () => {
    const payload = {
      file: JSON.stringify(null),
      schemas: [JSON.stringify({unknown: true})],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });

  test("2 schemas without $id", async () => {
    const payload = {
      file: JSON.stringify({}),
      schemas: [JSON.stringify({type: "object"}), JSON.stringify({type: "object"})],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });

  test("2 schemas with different $schema values", async () => {
    const payload = {
      file: JSON.stringify({test: true}),
      schemas: [ JSON.stringify({$schema: "http://json-schema.org/draft-07/schema#"}), JSON.stringify({$schema: "https://json-schema.org/draft/2020-12/schema"})],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });

  test("Syntax error in schema", async () => {
    const payload = {
      file: JSON.stringify({test: true}),
      schemas: ["{\"test\": true,}"],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(400);
  });

  test("Syntax error in file", async () => {
    const payload = {
      file: "{\"test\": true,}",
      schemas: [],
      rules: []
    };
    const res = await callApi(payload);
    expect(res.status).toBe(200);
  });
  
  
  describe("Testing a general Ajv schema against objects", () => {
    describe("Invalid objects", () => {
      const objects = declareEachInvalidJSONGeneralSchema();
      Object.keys(objects).forEach(key => {
        test("Invalid object against general schema, " + key, async () => {
          const payload = {
            file: JSON.stringify(objects[key]),
            schemas: [ JSON.stringify(GeneralSchema) ],
            rules: []
          };
          const res = await callApi(payload);
          expect(res.status).toBe(200);
          expect(res.body.syntaxValid).toBe(true);
          expect(res.body.schemaValid).toBe(false);
          expect(res.body.rulesValid).toBe(true);
          expect(res.body.schemaErrors).toBeDefined();
          expect(res.body.schemaErrors.length).toBeGreaterThan(0);
        });
      });
    });

    describe("Valid objects", () => {
      const objects = declareEachValidJSONGeneralSchema();
      Object.keys(objects).forEach(key => {
        test("Valid object against general schema, " + key, async () => {
          const payload = {
            file: JSON.stringify(objects[key]),
            schemas: [ JSON.stringify(GeneralSchema) ],
            rules: []
          };
          const res = await callApi(payload);
          expect(res.status).toBe(200);
          expect(res.body.syntaxValid).toBe(true);
          expect(res.body.schemaValid).toBe(true);
          expect(res.body.rulesValid).toBe(true);
        });
      });
    });
  });

  describe("Testing the planning assignment schema agains objects", () => {
    describe("Invalid objects", () => {
      const objects = declareEachInvalidJSONPlanningAssignment();
      Object.keys(objects).forEach(key => {
        test("Invalid object against planning assignment schema, " + key, async () => {
          const payload = {
            file: JSON.stringify(objects[key]),
            schemas: [ JSON.stringify(PlanningAssignment) ],
            rules: []
          };
          const res = await callApi(payload);
          expect(res.status).toBe(200);
          expect(res.body.syntaxValid).toBe(true);
          expect(res.body.schemaValid).toBe(false);
          expect(res.body.rulesValid).toBe(true);
          expect(res.body.schemaErrors).toBeDefined();
          expect(res.body.schemaErrors.length).toBeGreaterThan(0);
        });
      });
    });
    
    describe("Valid objects", () => {
      const objects = declareEachJSONPlanningAssignment();
      Object.keys(objects).forEach(key => {
        test("Valid object against planning assignment schema, " + key, async () => {
          const payload = {
            file: JSON.stringify(objects[key]),
            schemas: [ JSON.stringify(PlanningAssignment) ],
            rules: []
          };
          const res = await callApi(payload);
          console.log(res.body.schemaErrors);
          expect(res.status).toBe(200);
          expect(res.body.syntaxValid).toBe(true);
          expect(res.body.schemaValid).toBe(true);
          expect(res.body.rulesValid).toBe(true);
        });
      });
    });
  });
});
