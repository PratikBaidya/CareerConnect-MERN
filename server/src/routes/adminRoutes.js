import express from "express";
import { protect, adminOnly } from "../middleware/auth.js";
import {
  getStats,
  getUsers, toggleUserStatus, deleteUser,
  getAdminJobs, toggleJobStatus, deleteAdminJob,
  getAdminApplications, deleteAdminApplication,
  getAdminContacts, toggleContactResolved, deleteAdminContact,
} from "../controllers/adminController.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/stats", getStats);

router.get("/users", getUsers);
router.patch("/users/:id/toggle", toggleUserStatus);
router.delete("/users/:id", deleteUser);

router.get("/jobs", getAdminJobs);
router.patch("/jobs/:id/toggle", toggleJobStatus);
router.delete("/jobs/:id", deleteAdminJob);

router.get("/applications", getAdminApplications);
router.delete("/applications/:id", deleteAdminApplication);

router.get("/contacts", getAdminContacts);
router.patch("/contacts/:id/toggle", toggleContactResolved);
router.delete("/contacts/:id", deleteAdminContact);

export default router;
