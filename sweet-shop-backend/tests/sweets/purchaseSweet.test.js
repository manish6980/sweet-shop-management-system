const request = require("supertest");
const app = require("../../src/app");

describe("POST /api/sweets/:id/purchase", () => {
  it("should return 401 if no token is provided", async () => {
    const response = await request(app)
      .post("/api/sweets/123/purchase");

    expect(response.status).toBe(401);
  });
});
