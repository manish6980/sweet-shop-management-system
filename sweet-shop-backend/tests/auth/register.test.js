const request = require("supertest");
const app = require("../../src/app");


describe("POST /api/auth/login", () => {
  it("should login an existing user", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "testuser@example.com",
        password: "StrongPassword123"
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("token");
  });
});

const jwt = require("jsonwebtoken");

it("should return a valid JWT token on login", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .send({
      email: "testuser@example.com",
      password: "StrongPassword123"
    });

  expect(response.status).toBe(200);
  expect(response.body).toHaveProperty("token");

  const decodedToken = jwt.verify(
    response.body.token,
    process.env.JWT_SECRET
  );

  expect(decodedToken).toHaveProperty("userId");
});
it("should block access to protected route without token", async () => {
  const response = await request(app)
    .get("/api/protected-test");

  expect(response.status).toBe(401);
});

