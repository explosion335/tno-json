import request  from "supertest";
import app from "../src/app";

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
    expect(res.status).toBe(400);
  });
  

  // test("Testing purposes", async () => {
  //   const payload = {
  //     file: JSON.stringify(obj),
  //     schemas: [JSON.stringify(schema)],
  //     rules: []
  //   };
  //   const res = await request(app).post("/validate").send(payload).set('Content-Type', 'application/json').set('Accept', 'application/json');

  //   expect(res.status).toBe(200);
  //   console.log(res.body);
  // });
});
