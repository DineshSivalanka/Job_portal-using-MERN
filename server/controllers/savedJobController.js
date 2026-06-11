const SavedJob = require("../models/SavedJob");
const Job = require("../models/Job");

exports.saveJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const savedJob = await SavedJob.create({
      candidate: req.user.id,
      job: job._id,
    });

    res.status(201).json(savedJob);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Job already saved",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ candidate: req.user.id })
      .populate({ path: "job", populate: [
        { path: "company" },
        { path: "recruiter", select: "fullName email" },
      ] });

    res.json(savedJobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.removeSavedJob = async (req, res) => {
  try {
    const savedJob = await SavedJob.findOneAndDelete({
      candidate: req.user.id,
      job: req.params.jobId,
    });

    if (!savedJob) {
      return res.status(404).json({
        message: "Saved job not found",
      });
    }

    res.json({ message: "Job removed from saved list" });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
