import { Job, Application, SavedJob } from "../models/index.js";

// ── GET /api/jobs ─────────────────────────────────────────────
export const getJobs = async (req, res) => {
  try {
    const { page = 1, limit = 12, search, category, job_type, location, min_salary, sort = "-createdAt" } = req.query;
    const filter = { is_active: true, is_filled: false };

    if (search) filter.$text = { $search: search };
    if (category) filter.category = category;
    if (job_type) filter.job_type = job_type;
    if (location) filter.location = { $regex: location, $options: "i" };
    if (min_salary) filter.salary_min = { $gte: Number(min_salary) };

    const skip = (Number(page) - 1) * Number(limit);
    const [jobs, total] = await Promise.all([
      Job.find(filter).sort(sort).skip(skip).limit(Number(limit)).populate("employer", "first_name last_name company_name"),
      Job.countDocuments(filter),
    ]);

    res.json({ jobs, totalJobs: total, totalPages: Math.ceil(total / limit), currentPage: Number(page) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/jobs/my  (employer's own jobs) ───────────────────
export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id })
      .sort("-createdAt")
      .populate("application_count");
    res.json({ jobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/jobs/saved ───────────────────────────────────────
export const getSavedJobs = async (req, res) => {
  try {
    const saved = await SavedJob.find({ user: req.user._id }).populate("job");
    res.json({ jobs: saved.map((s) => s.job).filter(Boolean) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/jobs/:id ─────────────────────────────────────────
export const getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("employer", "first_name last_name company_name company_website");
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── POST /api/jobs ────────────────────────────────────────────
export const createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, employer: req.user._id, company_name: req.body.company_name || req.user.company_name });
    res.status(201).json({ message: "Job posted successfully", job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── PATCH /api/jobs/:id ───────────────────────────────────────
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, employer: req.user._id });
    if (!job) return res.status(404).json({ message: "Job not found or unauthorized" });
    Object.assign(job, req.body);
    await job.save();
    res.json({ message: "Job updated", job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── DELETE /api/jobs/:id ──────────────────────────────────────
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, employer: req.user._id });
    if (!job) return res.status(404).json({ message: "Job not found or unauthorized" });
    await Application.deleteMany({ job: req.params.id });
    await SavedJob.deleteMany({ job: req.params.id });
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── POST /api/jobs/:id/apply ──────────────────────────────────
export const applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job || !job.is_active) return res.status(404).json({ message: "Job not found or closed" });
    if (job.is_filled) return res.status(400).json({ message: "This position has already been filled" });
    if (job.deadline && new Date() > job.deadline) return res.status(400).json({ message: "The application deadline for this job has passed" });

    const exists = await Application.findOne({ job: req.params.id, applicant: req.user._id });
    if (exists) return res.status(400).json({ message: "You have already applied for this job" });

    const { cover_letter, contact_email, contact_phone } = req.body;
    const resume = req.file?.path;
    if (!resume) return res.status(400).json({ message: "Resume is required" });

    const application = await Application.create({
      job: req.params.id,
      applicant: req.user._id,
      resume,
      cover_letter,
      contact_email,
      contact_phone,
    });

    res.status(201).json({ message: "Application submitted successfully", application });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── POST /api/jobs/:id/save ───────────────────────────────────
export const toggleSaveJob = async (req, res) => {
  try {
    const existing = await SavedJob.findOne({ user: req.user._id, job: req.params.id });
    if (existing) {
      await existing.deleteOne();
      return res.json({ message: "Job removed from saved" });
    }
    await SavedJob.create({ user: req.user._id, job: req.params.id });
    res.json({ message: "Job saved!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/jobs/:id/applications  (employer) ────────────────
export const getJobApplications = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, employer: req.user._id });
    if (!job) return res.status(404).json({ message: "Job not found or unauthorized" });
    const applications = await Application.find({ job: req.params.id })
      .populate("applicant", "first_name last_name email username profile_picture skills experience_years education")
      .sort("-createdAt");
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/applications/my  (seeker) ───────────────────────
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate("job", "title company_name location job_type")
      .sort("-createdAt");
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── PATCH /api/applications/:id/status  (employer) ───────────
export const updateApplicationStatus = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id).populate("job");
    if (!app) return res.status(404).json({ message: "Application not found" });

    // Verify employer owns this job
    if (app.job.employer.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Unauthorized" });

    const previousStatus = app.status;
    app.status = req.body.status;
    await app.save();

    // Mark the job as filled the moment someone is accepted
    if (req.body.status === "accepted" && previousStatus !== "accepted") {
      await Job.findByIdAndUpdate(app.job._id, { is_filled: true });
    }

    // If an employer reverses an acceptance, reopen the job for new applicants
    // (only if no other application for this job is currently accepted)
    if (previousStatus === "accepted" && req.body.status !== "accepted") {
      const stillAccepted = await Application.exists({ job: app.job._id, status: "accepted" });
      if (!stillAccepted) await Job.findByIdAndUpdate(app.job._id, { is_filled: false });
    }

    res.json({ message: "Status updated", application: app });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
