
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createMonitor,
  getMonitors,
  updateMonitor,
  toggleMonitor,
  deleteMonitor,
} = require("../controllers/monitorController");

const {
  getDashboardStats,
} = require("../controllers/statsController");

const {
  getMonitorHistory,
} = require("../controllers/historyController");

// All monitor routes require authentication
router.use(protect);
router.get("/stats", getDashboardStats);
router.get("/:id/history", getMonitorHistory);
router.post("/", createMonitor);
router.get("/", getMonitors);
router.put("/:id", updateMonitor);
router.patch("/:id/toggle", toggleMonitor);
router.delete("/:id", deleteMonitor);

module.exports = router;
