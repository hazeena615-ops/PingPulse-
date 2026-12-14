
require("dotenv").config();
const startMonitoring = require("./services/monitorScheduler");
const app = require("./app");
const connectDB = require("./config/db");

// Initialize Firebase Admin
require("./config/firebaseAdmin");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    startMonitoring();
    app.listen(PORT, () => {
      console.log(`PingPulse server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
