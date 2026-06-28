import * as yup from "yup";

export const registerValidationSchema = yup.object({
  first_name: yup.string().trim().required("First name is required").min(2, "Too short"),
  last_name: yup.string().trim().required("Last name is required").min(2, "Too short"),
  username: yup
    .string()
    .trim()
    .required("Username is required")
    .min(3, "At least 3 characters")
    .max(30, "Username too long")
    .matches(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores"),
  email: yup.string().trim().required("Email is required").email("Invalid email"),
  phone: yup.string().matches(/^[0-9+\-\s]{7,15}$/, "Invalid phone number").nullable(),
  user_type: yup.string().oneOf(["seeker", "employer"]).required("Please select account type"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "At least 8 characters")
    .matches(/[A-Z]/, "Must contain one uppercase letter")
    .matches(/[a-z]/, "Must contain one lowercase letter")
    .matches(/[0-9]/, "Must contain one number")
    .matches(/[@$!%*?&]/, "Must contain one special character"),
  cpassword: yup
    .string()
    .required("Confirm password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
});

export const loginValidationSchema = yup.object({
  username: yup.string().trim().required("Username or email is required"),
  password: yup.string().trim().required("Password is required"),
});

export const jobPostValidationSchema = yup.object({
  title: yup.string().required("Job title is required").max(200),
  company_name: yup.string().required("Company name is required"),
  description: yup.string().required("Description is required").min(50, "Please provide a detailed description"),
  responsibilities: yup.string().required("Responsibilities are required"),
  requirements: yup.string().required("Requirements are required"),
  category: yup.string().required("Category is required"),
  job_type: yup.string().required("Job type is required"),
  location: yup.string().required("Location is required"),
  skills_required: yup.string().required("Required skills are required"),
  experience_required: yup.number().min(0).max(50).required("Experience is required"),
  salary_min: yup.number().positive().nullable(),
  salary_max: yup
    .number()
    .positive()
    .nullable()
    .when("salary_min", (salary_min, schema) =>
      salary_min ? schema.min(salary_min, "Max salary must be greater than min") : schema
    ),
  deadline: yup.date().nullable().min(new Date(), "Deadline must be in the future"),
});

export const applicationValidationSchema = yup.object({
  cover_letter: yup
    .string()
    .required("Cover letter is required")
    .min(100, "Please write a more detailed cover letter"),
  contact_email: yup.string().email("Invalid email").required("Contact email is required"),
  contact_phone: yup
    .string()
    .matches(/^[0-9+\-\s]{7,15}$/, "Invalid phone number")
    .required("Phone is required"),
  resume: yup
    .mixed()
    .test("required", "Resume is required", (v) => v && v.length > 0),
});

export const contactValidationSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email().required("Email is required"),
  subject: yup.string().required("Subject is required"),
  message: yup.string().required("Message is required").min(20),
});

export const seekerProfileValidationSchema = yup.object({
  phone: yup.string().nullable(),
  location: yup.string().nullable(),
  bio: yup.string().nullable(),
  skills: yup.string().nullable(),
  experience_years: yup.number().min(0).max(60).nullable(),
  education: yup.string().nullable(),
});

export const employerProfileValidationSchema = yup.object({
  phone: yup.string().nullable(),
  location: yup.string().nullable(),
  company_name: yup.string().required("Company name is required"),
  company_website: yup.string().url("Must be a valid URL").nullable(),
  company_description: yup.string().nullable(),
});
