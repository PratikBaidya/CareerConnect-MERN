import { Contact } from "../models/index.js";

// ── POST /api/contact ─────────────────────────────────────────
export const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const contact = await Contact.create({ name, email, subject, message });
    res.status(201).json({ message: "Message sent successfully", contact });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
