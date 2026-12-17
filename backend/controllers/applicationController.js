const mongoose = require("mongoose");
const Application = require("../models/Application");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// CREATE APPLICATION
const createApplication = async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL APPLICATIONS WITH SEARCH, FILTERS AND PAGINATION
const getApplications = async (req, res) => {
  try {
    const { status, jobType, search } = req.query;

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const skip = (page - 1) * limit;
    const filter = {};

    if (status) filter.status = status;
    if (jobType) filter.jobType = jobType;

    if (search && search.trim()) {
      const searchRegex = {
        $regex: escapeRegex(search.trim()),
        $options: "i",
      };

      filter.$or = [
        { companyName: searchRegex },
        { jobRole: searchRegex },
        { location: searchRegex },
      ];
    }

    const totalApplications = await Application.countDocuments(filter);

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: applications.length,
      totalApplications,
      currentPage: page,
      totalPages: Math.ceil(totalApplications / limit),
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE APPLICATION
const getApplicationById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE APPLICATION
const updateApplication = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE APPLICATION
const deleteApplication = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADD INTERVIEW
const addInterview = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const { interviewDate, round, notes } = req.body;

    if (!interviewDate || !round?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Interview date and round are required",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    application.interviews.push({
      interviewDate,
      round: round.trim(),
      notes: notes || "",
    });

    await application.save();

    res.status(201).json({
      success: true,
      message: "Interview added successfully",
      data: application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE INTERVIEW
const updateInterview = async (req, res) => {
  try {
    if (!isValidId(req.params.id) || !isValidId(req.params.interviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application or interview ID",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const interview = application.interviews.id(req.params.interviewId);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    const { interviewDate, round, notes } = req.body;

    if (interviewDate) interview.interviewDate = interviewDate;
    if (round !== undefined) interview.round = round.trim();
    if (notes !== undefined) interview.notes = notes;

    await application.save();

    res.status(200).json({
      success: true,
      message: "Interview updated successfully",
      data: application,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE INTERVIEW
const deleteInterview = async (req, res) => {
  try {
    if (!isValidId(req.params.id) || !isValidId(req.params.interviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application or interview ID",
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const interview = application.interviews.id(req.params.interviewId);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    interview.deleteOne();
    await application.save();

    res.status(200).json({
      success: true,
      message: "Interview deleted successfully",
      data: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  addInterview,
  updateInterview,
  deleteInterview,
};