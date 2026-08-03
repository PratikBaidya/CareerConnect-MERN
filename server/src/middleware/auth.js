import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ── JWT helpers ───────────────────────────────────────────────
export const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

export const setCookieToken = (res, token) => {
  const isProduction = process.env.NODE_ENV === "production";
  res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const clearCookieToken = (res) => {
  const isProduction = process.env.NODE_ENV === "production";
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
  });
};

// ── Protect routes ────────────────────────────────────────────
export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || !user.is_active) return res.status(401).json({ message: "User not found or inactive" });

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// ── Admin only ────────────────────────────────────────────────
export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Admin access required" });
  next();
};

// ── Employer only ─────────────────────────────────────────────
export const employerOnly = (req, res, next) => {
  if (req.user?.user_type !== "employer" && req.user?.role !== "admin")
    return res.status(403).json({ message: "Employer access required" });
  next();
};

// ── Seeker only ───────────────────────────────────────────────
export const seekerOnly = (req, res, next) => {
  if (req.user?.user_type !== "seeker")
    return res.status(403).json({ message: "Job seeker access required" });
  next();
};
