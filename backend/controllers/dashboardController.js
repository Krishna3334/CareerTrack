
const Application = require("../models/Application");

// Get Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalApplications = await Application.countDocuments();

    const applied = await Application.countDocuments({
      status: "Applied",
    });

    const interviews = await Application.countDocuments({
      status: "Interview",
    });

    const selected = await Application.countDocuments({
      status: "Selected",
    });

    const rejected = await Application.countDocuments({
      status: "Rejected",
    });

    const recentApplications = await Application.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalApplications,
        applied,
        interviews,
        selected,
        rejected,
        recentApplications,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };
