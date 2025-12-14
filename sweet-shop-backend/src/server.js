require("dotenv").config();
const app = require("./app");
const connectToDatabase = require("./config/database");

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Sweet Shop server running on port ${PORT}`);
  });
};

startServer();
