import request  from "supertest";
import app from "../src/app";

import obj from "../__tests__/util/testObjects/planningAssignmentWithRules/validObjects/ValidJson1.json";
import schema from "../__tests__/util/testSchemas/planningAssignmentWithRules.json";

describe("Test app.ts", () => {
  test("Getting root of API", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
  });

  test("Testing purposes", async () => {
    const payload = {
      file: JSON.stringify(obj),
      schemas: [JSON.stringify(schema)],
      rules: []
    };
    const res = await request(app).post("/validate").send(payload).set('Content-Type', 'application/json').set('Accept', 'application/json');

    expect(res.status).toBe(200);
    console.log(res.body);
  })
});
