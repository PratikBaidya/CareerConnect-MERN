import User from "../models/User.js";

// ── GET /api/profile/me ───────────────────────────────────────
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ profile: user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── PATCH /api/profile/me ─────────────────────────────────────
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const allowedFields = [
      "phone", "location", "bio",
      // seeker
      "skills", "experience_years", "education",
      // employer
      "company_name", "company_website", "company_description",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) user[field] = req.body[field];
    });

    // Handle uploaded files (from cloudinary via multer)
    if (req.files?.profile_picture?.[0]) user.profile_picture = req.files.profile_picture[0].path;
    if (req.files?.resume?.[0]) user.resume = req.files.resume[0].path;
    if (req.files?.company_logo?.[0]) user.company_logo = req.files.company_logo[0].path;

    await user.save();
    res.json({ message: "Profile updated", profile: user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
