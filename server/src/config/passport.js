import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/User.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ googleId: profile.id });

        if (!user) {
          // Check if email already exists
          user = await User.findOne({ email: profile.emails[0].value });
          if (user) {
            // Link Google account to existing user
            user.googleId = profile.id;
            if (!user.profile_picture && profile.photos[0]?.value) {
              user.profile_picture = profile.photos[0].value;
            }
            await user.save();
          } else {
            // Create new user from Google profile — role not chosen yet
            const nameParts = profile.displayName.split(" ");
            user = await User.create({
              googleId: profile.id,
              first_name: nameParts[0] || "User",
              last_name: nameParts.slice(1).join(" ") || "",
              username: `google_${profile.id}`,
              email: profile.emails[0].value,
              profile_picture: profile.photos[0]?.value || "",
              is_verified: true, // Google accounts are pre-verified
              needs_role_selection: true, // user must pick seeker/employer before using the app
            });
          }
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

export default passport;
