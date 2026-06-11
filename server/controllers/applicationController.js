const Application = require("../models/Application");
const Job = require("../models/Job");

exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const alreadyApplied = await Application.findOne({
      candidate: req.user.id,
      job: job._id,
    });
    if (alreadyApplied) {
      return res.status(409).json({
        message: "You have already applied for this job",
      });
    }

    const application = await Application.create({
      candidate: req.user.id,
      recruiter: job.recruiter,
      job: job._id,
      resumeUrl: req.body.resumeUrl || "",
      coverLetter: req.body.coverLetter || "",
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.user.id,
    })
      .populate({ path: "job", populate: [
        { path: "company" },
        { path: "recruiter", select: "fullName email" },
      ] });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getApplicationsForRecruiter = async (req, res) => {
  try {
    const applications = await Application.find({
      recruiter: req.user.id,
    })
      .populate("candidate", "fullName email")
      .populate({ path: "job", populate: { path: "company" } });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const application = await Application.findById(req.params.applicationId);
    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    if (String(application.recruiter) !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to update this application",
      });
    }

    const { status } = req.body;
    if (!status) {
      return res.status(400).json({
        message: "Status is required",
      });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
