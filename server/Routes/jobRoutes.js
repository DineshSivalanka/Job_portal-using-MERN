const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  createJob,
  getAllJobs,
  getJobById,
  getJobsByRecruiter,
} = require("../controllers/jobController");

router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.get("/recruiter/me", protect, authorizeRoles("recruiter"), getJobsByRecruiter);
router.post("/", protect, authorizeRoles("recruiter"), createJob);

module.exports = router;
