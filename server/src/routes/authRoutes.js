import express from "express";
import passport from "../config/passport.js";
import { register, verifyToken, login, logout, getMe, googleCallback, selectRole } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-token", verifyToken);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, getMe);
router.patch("/select-role", protect, selectRole);

// Google OAuth
router.get("/google", (req, res, next) => {
  const redirect = req.query.redirect || "/";
  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: redirect,
  })(req, res, next);
});

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${process.env.CLIENT_URL}/?error=oauth_failed` }),
  googleCallback
);

export default router;
