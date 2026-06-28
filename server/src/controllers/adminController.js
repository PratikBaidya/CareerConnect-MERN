import User from "../models/User.js";
import { Job, Application, SavedJob, Contact } from "../models/index.js";

// ── GET /api/admin/stats ──────────────────────────────────────
export const getStats = async (req, res) => {
  try {
    const [
      total_users, seekers, employers,
      total_jobs, active_jobs,
      total_applications, pending_applications,
      total_contacts, unresolved_contacts,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ user_type: "seeker" }),
      User.countDocuments({ user_type: "employer" }),
      Job.countDocuments(),
      Job.countDocuments({ is_active: true }),
      Application.countDocuments(),
      Application.countDocuments({ status: "pending" }),
      Contact.countDocuments(),
      Contact.countDocuments({ is_resolved: false }),
    ]);

    res.json({
      total_users, seekers, employers,
      total_jobs, active_jobs,
      total_applications, pending_applications,
      total_contacts, unresolved_contacts,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/admin/users ──────────────────────────────────────
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort("-createdAt");
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── PATCH /api/admin/users/:id/toggle ────────────────────────
export const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.is_active = !user.is_active;
    await user.save();
    res.json({ message: `User ${user.is_active ? "activated" : "deactivated"}`, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── DELETE /api/admin/users/:id ───────────────────────────────
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await Job.deleteMany({ employer: req.params.id });
    await Application.deleteMany({ applicant: req.params.id });
    await SavedJob.deleteMany({ user: req.params.id });
    res.json({ message: "User and all related data deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/admin/jobs ───────────────────────────────────────
export const getAdminJobs = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const filter = {};
    if (search) filter.$text = { $search: search };
    const skip = (Number(page) - 1) * Number(limit);
    const [jobs, total] = await Promise.all([
      Job.find(filter).sort("-createdAt").skip(skip).limit(Number(limit))
        .populate("employer", "first_name last_name email"),
      Job.countDocuments(filter),
    ]);
    res.json({ jobs, total, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── PATCH /api/admin/jobs/:id/toggle ─────────────────────────
export const toggleJobStatus = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    job.is_active = !job.is_active;
    await job.save();
    res.json({ message: `Job ${job.is_active ? "activated" : "deactivated"}`, job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── DELETE /api/admin/jobs/:id ────────────────────────────────
export const deleteAdminJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    await Application.deleteMany({ job: req.params.id });
    await SavedJob.deleteMany({ job: req.params.id });
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/admin/applications ───────────────────────────────
export const getAdminApplications = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const skip = (Number(page) - 1) * Number(limit);
    const [applications, total] = await Promise.all([
      Application.find(filter).sort("-createdAt").skip(skip).limit(Number(limit))
        .populate("job", "title company_name")
        .populate("applicant", "first_name last_name email"),
      Application.countDocuments(filter),
    ]);
    res.json({ applications, total, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── DELETE /api/admin/applications/:id ───────────────────────
export const deleteAdminApplication = async (req, res) => {
  try {
    const app = await Application.findByIdAndDelete(req.params.id);
    if (!app) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── GET /api/admin/contacts ───────────────────────────────────
export const getAdminContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort("-createdAt");
    res.json({ contacts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── PATCH /api/admin/contacts/:id/toggle ─────────────────────
export const toggleContactResolved = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    contact.is_resolved = !contact.is_resolved;
    await contact.save();
    res.json({ message: "Updated", contact });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── DELETE /api/admin/contacts/:id ───────────────────────────
export const deleteAdminContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.json({ message: "Contact deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
