const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/auth.middleware");
const Sweet = require("../models/sweet.model");

// GET all sweets (protected)
router.get("/", authenticateUser, async (req, res) => {
  const sweets = await Sweet.find();
  res.status(200).json(sweets);
});

// Search sweets (protected)
router.get("/search", authenticateUser, async (req, res) => {
  const { name, category, minPrice, maxPrice } = req.query;

  const query = {};

  if (name) {
    query.name = { $regex: name, $options: "i" };
  }

  if (category) {
    query.category = category;
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  const sweets = await Sweet.find(query);
  res.status(200).json(sweets);
});

// Add a new sweet (ADMIN only)
router.post("/", authenticateUser, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const { name, category, price, quantity } = req.body;

  const newSweet = new Sweet({
    name,
    category,
    price,
    quantity
  });

  const savedSweet = await newSweet.save();
  res.status(201).json(savedSweet);
});

// Purchase a sweet (USER)
router.post("/:id/purchase", authenticateUser, async (req, res) => {
  const { id } = req.params;

  const sweet = await Sweet.findById(id);

  if (!sweet) {
    return res.status(404).json({ message: "Sweet not found" });
  }

  if (sweet.quantity <= 0) {
    return res.status(400).json({ message: "Sweet out of stock" });
  }

  sweet.quantity -= 1;
  await sweet.save();

  res.status(200).json(sweet);
});

// Restock a sweet (ADMIN only)
router.post("/:id/restock", authenticateUser, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const { id } = req.params;
  const { quantity } = req.body;

  const sweet = await Sweet.findById(id);

  if (!sweet) {
    return res.status(404).json({ message: "Sweet not found" });
  }

  const restockAmount = Number(quantity) || 0;
  sweet.quantity += restockAmount;

  await sweet.save();
  res.status(200).json(sweet);
});

// DELETE sweet (ADMIN only) ✅ FIX
router.delete("/:id", authenticateUser, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  const deletedSweet = await Sweet.findByIdAndDelete(req.params.id);

  if (!deletedSweet) {
    return res.status(404).json({ message: "Sweet not found" });
  }

  res.status(200).json({ message: "Sweet deleted successfully" });
});

module.exports = router;
