const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  saveJob,
  getSavedJobs,
  removeSavedJob,
} = require("../controllers/savedJobController");

router.post("/save/:jobId", protect, authorizeRoles("candidate"), saveJob);
router.get("/", protect, authorizeRoles("candidate"), getSavedJobs);
router.delete("/remove/:jobId", protect, authorizeRoles("candidate"), removeSavedJob);

module.exports = router;
