const request = require("supertest");
const app = require("../../src/app");

describe("POST /api/sweets", () => {
  it("should return 401 if no token is provided", async () => {
    const response = await request(app)
      .post("/api/sweets")
      .send({
        name: "Rasgulla",
        category: "Dessert",
        price: 15,
        quantity: 100
      });

    expect(response.status).toBe(401);
  });
});
