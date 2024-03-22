import request  from "supertest";

import app from "../src/app";
import exp from "constants";

describe("Test app.ts", () => {
  test("Getting root of API", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
  });
});
