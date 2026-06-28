import express from "express";
import { protect } from "../middleware/auth.js";
import { uploadFields } from "../config/cloudinary.js";
import { getProfile, updateProfile } from "../controllers/profileController.js";

const router = express.Router();

router.get("/me", protect, getProfile);
router.patch(
  "/me",
  protect,
  uploadFields.fields([
    { name: "profile_picture", maxCount: 1 },
    { name: "resume", maxCount: 1 },
    { name: "company_logo", maxCount: 1 },
  ]),
  updateProfile
);

export default router;
