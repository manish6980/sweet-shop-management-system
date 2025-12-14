const mongoose = require("mongoose");
require("../../src/models/user.model");

describe("User Model", () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URL);
  });

  beforeEach(async () => {
    await mongoose.connection.db.collection("users").deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it("should save a user with name, email and password", async () => {
    const User = mongoose.model("User");

    const user = new User({
      name: "Test User",
      email: "modeltest@example.com",
      password: "hashedpassword"
    });

    const savedUser = await user.save();

    expect(savedUser.email).toBe("modeltest@example.com");
  });

  it("should hash the password before saving the user", async () => {
    const User = mongoose.model("User");

    const plainPassword = "MyPlainPassword123";

    const user = new User({
      name: "Hash Test User",
      email: "hashtest@example.com",
      password: plainPassword
    });

    const savedUser = await user.save();

    expect(savedUser.password).not.toBe(plainPassword);
  });
});
