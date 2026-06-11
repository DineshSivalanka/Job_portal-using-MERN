const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
} = require("../controllers/companyController");

router.get("/", getAllCompanies);
router.get("/:id", getCompanyById);
router.post("/", protect, authorizeRoles("recruiter"), createCompany);
router.patch("/:id", protect, authorizeRoles("recruiter"), updateCompany);

module.exports = router;
