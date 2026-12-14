
const mongoose = require("mongoose");

const Monitor = require("../models/Monitor");
const Check = require("../models/Check");

// Validate monitor name
const validateName = (name) => {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    name.trim().length <= 100
  );
};

// Validate URL
const validateUrl = (url) => {
  if (typeof url !== "string" || !url.trim()) {
    return null;
  }

  try {
    const parsedUrl = new URL(url.trim());

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return null;
    }

    if (parsedUrl.username || parsedUrl.password) {
      return null;
    }

    return parsedUrl.toString();
  } catch {
    return null;
  }
};

// Validate monitoring interval
const validateInterval = (interval) => {
  return (
    Number.isInteger(interval) &&
    interval >= 1 &&
    interval <= 60
  );
};

// Add a new monitor
const createMonitor = async (req, res) => {
  try {
    const { name, url, intervalMinutes = 5 } = req.body;

    if (!validateName(name)) {
      return res.status(400).json({
        success: false,
        message: "Name is required and must be under 100 characters",
      });
    }

    const validUrl = validateUrl(url);

    if (!validUrl) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid HTTP or HTTPS URL",
      });
    }

    if (!validateInterval(intervalMinutes)) {
      return res.status(400).json({
        success: false,
        message: "Interval must be between 1 and 60 minutes",
      });
    }

    const monitor = await Monitor.create({
      ownerId: req.user.uid,
      name: name.trim(),
      url: validUrl,
      intervalMinutes,
    });

    return res.status(201).json({
      success: true,
      message: "Monitor created successfully",
      monitor,
    });
  } catch (error) {
    console.error("Create monitor error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create monitor",
    });
  }
};

// Get all monitors belonging to the logged-in user
const getMonitors = async (req, res) => {
  try {
    const monitors = await Monitor.find({
      ownerId: req.user.uid,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: monitors.length,
      monitors,
    });
  } catch (error) {
    console.error("Get monitors error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch monitors",
    });
  }
};

// Update a monitor
const updateMonitor = async (req, res) => {
  try {
    const { name, url, intervalMinutes } = req.body;
    const updates = {};

    if (name !== undefined) {
      if (!validateName(name)) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid monitor name",
        });
      }

      updates.name = name.trim();
    }

    if (url !== undefined) {
      const validUrl = validateUrl(url);

      if (!validUrl) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid HTTP or HTTPS URL",
        });
      }

      updates.url = validUrl;
    }

    if (intervalMinutes !== undefined) {
      if (!validateInterval(intervalMinutes)) {
        return res.status(400).json({
          success: false,
          message: "Interval must be between 1 and 60 minutes",
        });
      }

      updates.intervalMinutes = intervalMinutes;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one valid field to update",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid monitor ID",
      });
    }

    const monitor = await Monitor.findOneAndUpdate(
      {
        _id: req.params.id,
        ownerId: req.user.uid,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!monitor) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Monitor updated successfully",
      monitor,
    });
  } catch (error) {
    console.error("Update monitor error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update monitor",
    });
  }
};

// Pause or resume a monitor
const toggleMonitor = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid monitor ID",
      });
    }

    const monitor = await Monitor.findOne({
      _id: req.params.id,
      ownerId: req.user.uid,
    });

    if (!monitor) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
    }

    monitor.isPaused = !monitor.isPaused;
    await monitor.save();

    return res.status(200).json({
      success: true,
      message: monitor.isPaused
        ? "Monitor paused successfully"
        : "Monitor resumed successfully",
      monitor,
    });
  } catch (error) {
    console.error("Toggle monitor error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update monitor status",
    });
  }
};

// Delete a monitor and its monitoring history
const deleteMonitor = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid monitor ID",
      });
    }

    const monitor = await Monitor.findOneAndDelete({
      _id: req.params.id,
      ownerId: req.user.uid,
    });

    if (!monitor) {
      return res.status(404).json({
        success: false,
        message: "Monitor not found",
      });
    }

    // Delete all associated check history
    await Check.deleteMany({
      monitorId: monitor._id,
    });

    return res.status(200).json({
      success: true,
      message: "Monitor and its history deleted successfully",
    });
  } catch (error) {
    console.error("Delete monitor error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete monitor",
    });
  }
};

module.exports = {
  createMonitor,
  getMonitors,
  updateMonitor,
  toggleMonitor,
  deleteMonitor,
};
