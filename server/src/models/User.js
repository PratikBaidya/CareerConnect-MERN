import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    // ── Core ──────────────────────────────────────────────
    googleId: { type: String, sparse: true },
    username: { type: String, required: true, unique: true, trim: true },
    first_name: { type: String, required: true, trim: true },
    last_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    user_type: { type: String, enum: ["seeker", "employer"], default: "seeker" },
    needs_role_selection: { type: Boolean, default: false }, // true for new Google sign-ups until they pick seeker/employer
    is_active: { type: Boolean, default: true },
    is_verified: { type: Boolean, default: false },

    // ── Verification ──────────────────────────────────────
    verification_token: { type: String, select: false },
    verification_token_expires: { type: Date, select: false },

    // ── Profile (shared) ──────────────────────────────────
    profile_picture: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    bio: { type: String, default: "" },

    // ── Seeker-specific ───────────────────────────────────
    resume: { type: String, default: "" },
    skills: { type: String, default: "" },          // CSV
    experience_years: { type: Number, default: 0 },
    education: { type: String, default: "" },

    // ── Employer-specific ─────────────────────────────────
    company_name: { type: String, default: "" },
    company_website: { type: String, default: "" },
    company_logo: { type: String, default: "" },
    company_description: { type: String, default: "" },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
