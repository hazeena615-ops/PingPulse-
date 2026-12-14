
const cron = require("node-cron");

const Monitor = require("../models/Monitor");
const checkWebsite = require("./monitorService");

let isRunning = false;

// Check all monitors that are due
const runMonitoringCycle = async () => {
  if (isRunning) {
    return;
  }

  isRunning = true;

  try {
    const now = new Date();

    const monitors = await Monitor.find({
      isPaused: false,
      $or: [
        { lastCheckedAt: null },
        { lastCheckedAt: { $exists: false } },
        {
          $expr: {
            $lte: [
              "$lastCheckedAt",
              {
                $subtract: [
                  now,
                  { $multiply: ["$intervalMinutes", 60000] },
                ],
              },
            ],
          },
        },
      ],
    });

    for (const monitor of monitors) {
      try {
        await checkWebsite(monitor);
      } catch (error) {
        console.error(
          `Failed to check ${monitor.name}:`,
          error.message
        );
      }
    }
  } catch (error) {
    console.error("Monitoring scheduler error:", error.message);
  } finally {
    isRunning = false;
  }
};

// Start monitoring
const startMonitoring = () => {
  console.log("PingPulse monitoring scheduler started!");

  // Run one cycle immediately after startup
  runMonitoringCycle();

  // Run every minute
  cron.schedule("* * * * *", runMonitoringCycle);
};

module.exports = startMonitoring;
