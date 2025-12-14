const mongoose = require("mongoose");
require("../../src/models/sweet.model");

describe("Sweet Model", () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URL);
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it("should save a sweet with name, category, price and quantity", async () => {
    const Sweet = mongoose.model("Sweet");

    const sweet = new Sweet({
      name: "Gulab Jamun",
      category: "Dessert",
      price: 20,
      quantity: 50
    });

    const savedSweet = await sweet.save();

    expect(savedSweet.name).toBe("Gulab Jamun");
    expect(savedSweet.quantity).toBe(50);
  });
});
