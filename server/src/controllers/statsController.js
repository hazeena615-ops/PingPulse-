
const Monitor = require("../models/Monitor");
const Check = require("../models/Check");

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    // Get all monitors belonging to the logged-in user
    const monitors = await Monitor.find({
      ownerId: req.user.uid,
    });

    const totalMonitors = monitors.length;

    const upMonitors = monitors.filter(
      (monitor) => monitor.status === "UP"
    ).length;

    const downMonitors = monitors.filter(
      (monitor) => monitor.status === "DOWN"
    ).length;

    // Get monitor IDs belonging to this user
    const monitorIds = monitors.map((monitor) => monitor._id);

    // Calculate statistics from the last 24 hours
    const twentyFourHoursAgo = new Date(
      Date.now() - 24 * 60 * 60 * 1000
    );

    const checks = await Check.find({
      monitorId: { $in: monitorIds },
      checkedAt: { $gte: twentyFourHoursAgo },
    });

    const totalChecks = checks.length;

    const successfulChecks = checks.filter(
      (check) => check.status === "UP"
    ).length;

    const uptimePercentage =
      totalChecks > 0
        ? Number(
            ((successfulChecks / totalChecks) * 100).toFixed(2)
          )
        : 0;

    const responseTimes = checks
      .filter((check) => check.status === "UP")
      .map((check) => check.responseTime);

    const averageResponseTime =
      responseTimes.length > 0
        ? Math.round(
            responseTimes.reduce((sum, time) => sum + time, 0) /
              responseTimes.length
          )
        : 0;

    res.status(200).json({
      success: true,
      data: {
        totalMonitors,
        upMonitors,
        downMonitors,
        uptimePercentage,
        averageResponseTime,
        totalChecks,
      },
    });
  } catch (error) {
    console.error("Dashboard statistics error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
};

module.exports = {
  getDashboardStats,
};
