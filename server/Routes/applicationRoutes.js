const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  applyJob,
  getMyApplications,
  getApplicationsForRecruiter,
  updateApplicationStatus,
} = require("../controllers/applicationController");

router.post("/apply/:jobId", protect, authorizeRoles("candidate"), applyJob);
router.get("/my-applications", protect, authorizeRoles("candidate"), getMyApplications);
router.get("/recruiter", protect, authorizeRoles("recruiter"), getApplicationsForRecruiter);
router.patch("/:applicationId/status", protect, authorizeRoles("recruiter"), updateApplicationStatus);

module.exports = router;
