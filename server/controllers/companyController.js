const Company = require("../models/Company");

exports.createCompany = async (req, res) => {
  try {
    const { name, description, website, location, logoUrl } = req.body;

    const company = await Company.create({
      name,
      description,
      website,
      location,
      logoUrl,
      recruiter: req.user.id,
    });

    res.status(201).json(company);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find().populate("recruiter", "fullName email");
    res.json(companies);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate("recruiter", "fullName email");
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    res.json(company);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    if (String(company.recruiter) !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to edit this company",
      });
    }

    const updates = ["name", "description", "website", "location", "logoUrl"];
    updates.forEach((field) => {
      if (req.body[field] !== undefined) {
        company[field] = req.body[field];
      }
    });

    await company.save();
    res.json(company);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
