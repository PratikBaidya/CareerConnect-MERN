import mongoose from "mongoose";

// ── Job ───────────────────────────────────────────────────────
const jobSchema = new mongoose.Schema(
  {
    employer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    company_name: { type: String, required: true },
    company_logo: { type: String, default: "" },
    description: { type: String, required: true },
    responsibilities: { type: String, default: "" },
    requirements: { type: String, default: "" },
    category: {
      type: String,
      enum: ["it", "business", "finance", "marketing", "sales", "healthcare", "education", "engineering", "other"],
      required: true,
    },
    job_type: {
      type: String,
      enum: ["full-time", "part-time", "contract", "internship", "remote"],
      required: true,
    },
    location: { type: String, required: true },
    salary_min: { type: Number, default: null },
    salary_max: { type: Number, default: null },
    experience_required: { type: Number, default: 0 },
    skills_required: { type: String, default: "" }, // CSV
    deadline: { type: Date, default: null },
    is_active: { type: Boolean, default: true },
    is_filled: { type: Boolean, default: false },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

jobSchema.index({ title: "text", description: "text", skills_required: "text", company_name: "text" });
jobSchema.virtual("posted_date").get(function () { return this.createdAt; });
jobSchema.virtual("application_count", {
  ref: "Application",
  localField: "_id",
  foreignField: "job",
  count: true,
});

export const Job = mongoose.model("Job", jobSchema);

// ── Application ───────────────────────────────────────────────
const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    resume: { type: String, required: true },
    cover_letter: { type: String, required: true },
    contact_email: { type: String, required: true },
    contact_phone: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "reviewed", "shortlisted", "rejected", "accepted"],
      default: "pending",
    },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

export const Application = mongoose.model("Application", applicationSchema);

// ── SavedJob ──────────────────────────────────────────────────
const savedJobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  },
  { timestamps: true }
);

savedJobSchema.index({ user: 1, job: 1 }, { unique: true });

export const SavedJob = mongoose.model("SavedJob", savedJobSchema);

// ── Contact ───────────────────────────────────────────────────
const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    is_resolved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Contact = mongoose.model("Contact", contactSchema);
