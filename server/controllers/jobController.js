const Job = require("../models/Job");
const Company = require("../models/Company");

exports.createJob = async (req, res) => {
  try {
    const { company, title, description, location, jobType, salary, experienceLevel, skillsRequired, openings } = req.body;

    if (!company) {
      return res.status(400).json({
        message: "Company ID is required",
      });
    }

    const companyDoc = await Company.findById(company);
    if (!companyDoc) {
      return res.status(404).json({
        message: "Company not found",
      });
    }

    const job = await Job.create({
      company,
      title,
      description,
      location,
      jobType,
      salary,
      experienceLevel,
      skillsRequired,
      openings,
      recruiter: req.user.id,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("company")
      .populate("recruiter", "fullName email");

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("company")
      .populate("recruiter", "fullName email");

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getJobsByRecruiter = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user.id })
      .populate("company")
      .populate("recruiter", "fullName email");

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
