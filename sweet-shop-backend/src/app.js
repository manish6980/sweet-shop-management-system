const express = require("express");
const cors = require("cors");
const sweetsRoutes = require("./routes/sweets.routes");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/sweets", sweetsRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Sweet Shop backend is running"
  });
});
const authenticateUser = require("./middleware/auth.middleware");

app.get("/api/protected-test", authenticateUser, (req, res) => {
  res.status(200).json({
    message: "You are authorized"
  });
});

module.exports = app;
