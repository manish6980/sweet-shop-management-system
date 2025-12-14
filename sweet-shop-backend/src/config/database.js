const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    const databaseUrl = process.env.MONGODB_URL;

    await mongoose.connect(databaseUrl);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  }
};

module.exports = connectToDatabase;
