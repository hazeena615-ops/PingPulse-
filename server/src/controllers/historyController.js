
const Monitor = require("../models/Monitor");
const Check = require("../models/Check");

// Get monitoring history for a specific website
const getMonitorHistory = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify that this monitor belongs to the logged-in user
    const monitor = await Monitor.findOne({
      _id: id,
      ownerId: req.user.uid,
    });

    if (!monitor) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
    }

    // Fetch the latest 50 monitoring records
    const history = await Check.find({
      monitorId: monitor._id,
    })
      .sort({ checkedAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      monitor: {
        id: monitor._id,
        name: monitor.name,
        url: monitor.url,
        status: monitor.status,
      },
      totalRecords: history.length,
      history,
    });
  } catch (error) {
    console.error("Monitor history error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch monitoring history",
    });
  }
};

module.exports = {
  getMonitorHistory,
};
