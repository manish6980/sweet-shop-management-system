const request = require("supertest");
const app = require("../../src/app");

describe("GET /api/sweets", () => {
  it("should return 401 if no token is provided", async () => {
    const response = await request(app).get("/api/sweets");

    expect(response.status).toBe(401);
  });
});
