
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    jobRole: {
      type: String,
      required: true,
      trim: true,
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract"],
      required: true,
    },

    location: {
      type: String,
      trim: true,
    },

    applicationDate: {
      type: Date,
      default: Date.now,
    },

    jobDescription: {
      type: String,
      trim: true,
    },

    applicationLink: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied",
    },

    interviews: [
      {
        interviewDate: Date,
        round: String,
        notes: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Application", applicationSchema);
