const request = require("supertest");
const app = require("../../src/app");

describe("POST /api/sweets/:id/restock", () => {
  it("should return 401 if no token is provided", async () => {
    const response = await request(app)
      .post("/api/sweets/123/restock")
      .send({ quantity: 10 });

    expect(response.status).toBe(401);
  });
});
