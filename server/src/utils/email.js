import nodemailer from "nodemailer";
import crypto from "crypto";

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

export const generateOTP = () => {
  const token = crypto.randomInt(100000, 999999).toString();
  const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
  return { token, expires };
};

export const sendVerificationEmail = async (email, token) => {
  await transporter.sendMail({
    from: `"CareerConnect" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your CareerConnect account",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
        <h2 style="color: #e05c2b;">CareerConnect</h2>
        <p>Your verification code is:</p>
        <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #e05c2b; margin: 20px 0;">${token}</div>
        <p>This code expires in <strong>15 minutes</strong>.</p>
        <p style="color: #888; font-size: 12px;">If you didn't request this, please ignore this email.</p>
      </div>
    `,
  });
};
