import User from "../models/User.js";
import { signToken, setCookieToken } from "../middleware/auth.js";
import { generateOTP, sendVerificationEmail } from "../utils/email.js";

// POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { first_name, last_name, username, email, password, phone, user_type } = req.body;

    if (await User.findOne({ email })) return res.status(400).json({ message: "Email already registered" });
    if (await User.findOne({ username })) return res.status(400).json({ message: "Username already taken" });

    const { token, expires } = generateOTP();
    await User.create({
      first_name, last_name, username, email, password, phone, user_type,
      verification_token: token,
      verification_token_expires: expires,
    });

    await sendVerificationEmail(email, token);
    res.status(201).json({ message: "Account created! Check your email for the verification code.", email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/verify-token
export const verifyToken = async (req, res) => {
  try {
    const { email, token } = req.body;
    const user = await User.findOne({ email }).select("+verification_token +verification_token_expires");
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.is_verified) return res.status(400).json({ message: "Email already verified" });
    if (user.verification_token !== token) return res.status(400).json({ message: "Invalid verification code" });
    if (new Date() > user.verification_token_expires) return res.status(400).json({ message: "Code expired. Please register again." });

    user.is_verified = true;
    user.verification_token = undefined;
    user.verification_token_expires = undefined;
    await user.save();

    res.json({ message: "Email verified! You can now log in." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({
      $or: [{ username }, { email: username }],
    }).select("+password");

    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: "Invalid credentials" });
    if (!user.is_verified) return res.status(403).json({ message: "Please verify your email first" });
    if (!user.is_active) return res.status(403).json({ message: "Account is deactivated. Contact support." });

    const token = signToken(user._id);
    setCookieToken(res, token);

    const userObj = user.toObject();
    delete userObj.password;
    res.json({ message: "Login successful", user: userObj });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/logout
export const logout = (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
  res.json({ message: "Logged out successfully" });
};

// GET /api/auth/me
export const getMe = async (req, res) => {
  res.json({ user: req.user });
};

// GET /api/auth/google/callback
export const googleCallback = async (req, res) => {
  try {
    const token = signToken(req.user._id);
    setCookieToken(res, token);

    // New Google sign-ups must choose seeker/employer before going anywhere else
    if (req.user.needs_role_selection) {
      return res.redirect(`${process.env.CLIENT_URL}/choose-role`);
    }

    // state param holds the original path the frontend sent
    const redirect = req.query.state || "/";
    const safeRedirect = redirect.startsWith("/") ? redirect : "/";
    res.redirect(`${process.env.CLIENT_URL}${safeRedirect}`);
  } catch (err) {
    res.redirect(`${process.env.CLIENT_URL}/?error=oauth_failed`);
  }
};

// PATCH /api/auth/select-role  — called once by new Google users
export const selectRole = async (req, res) => {
  try {
    const { user_type } = req.body;
    if (!["seeker", "employer"].includes(user_type))
      return res.status(400).json({ message: "Invalid role" });

    const user = await User.findById(req.user._id);
    user.user_type = user_type;
    user.needs_role_selection = false;
    await user.save();

    res.json({ message: "Role saved", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
