import express from "express";
import { protect, employerOnly, seekerOnly } from "../middleware/auth.js";
import { uploadDocument } from "../config/cloudinary.js";
import {
  getJobs, getJob, getMyJobs, getSavedJobs,
  createJob, updateJob, deleteJob,
  applyJob, toggleSaveJob,
  getJobApplications,
} from "../controllers/jobController.js";

const router = express.Router();

// ⚠️  Static routes MUST come before /:id or Express matches them as IDs
router.get("/my", protect, employerOnly, getMyJobs);
router.get("/saved", protect, seekerOnly, getSavedJobs);

// Public
router.get("/", getJobs);
router.get("/:id", getJob);

// Seeker
router.post("/:id/apply", protect, seekerOnly, uploadDocument.single("resume"), applyJob);
router.post("/:id/save", protect, seekerOnly, toggleSaveJob);

// Employer
router.post("/", protect, employerOnly, createJob);
router.patch("/:id", protect, employerOnly, updateJob);
router.delete("/:id", protect, employerOnly, deleteJob);
router.get("/:id/applications", protect, employerOnly, getJobApplications);

export default router;
