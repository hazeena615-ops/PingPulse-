const monitorRoutes = require("./routes/monitorRoutes");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL
}));

app.use(express.json());
app.use("/api/monitors", monitorRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PingPulse API is running!"
  });
});

module.exports = app;
