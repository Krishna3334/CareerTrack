const express = require("express");
const router = express.Router();

const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  addInterview,
  updateInterview,
  deleteInterview,
} = require("../controllers/applicationController");

router.post("/", createApplication);
router.get("/", getApplications);

// Interview routes
router.post("/:id/interviews", addInterview);
router.put("/:id/interviews/:interviewId", updateInterview);
router.delete("/:id/interviews/:interviewId", deleteInterview);

// Individual application routes
router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;