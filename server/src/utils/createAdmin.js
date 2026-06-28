/**
 * Run once to create the first admin user (from the server/ folder):
 *   node src/utils/createAdmin.js
 */
import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";

await mongoose.connect(process.env.MONGO_URI);

const existing = await User.findOne({ role: "admin" });
if (existing) {
  console.log("Admin already exists:", existing.email);
  process.exit(0);
}

const admin = await User.create({
  first_name: "Admin",
  last_name: "User",
  username: "admin",
  email: "admin@careerconnect.com",
  password: "Admin@1234",
  role: "admin",
  user_type: "seeker",
  is_verified: true,
  is_active: true,
});

console.log("✅ Admin created:", admin.email, "/ password: Admin@1234");
console.log("⚠️  Change the password immediately after first login!");
await mongoose.disconnect();
