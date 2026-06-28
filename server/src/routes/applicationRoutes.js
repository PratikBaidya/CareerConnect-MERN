import express from "express";
import { protect, seekerOnly, employerOnly } from "../middleware/auth.js";
import { getMyApplications, updateApplicationStatus } from "../controllers/jobController.js";

const router = express.Router();

router.get("/my", protect, seekerOnly, getMyApplications);
router.patch("/:id/status", protect, employerOnly, updateApplicationStatus);

export default router;
