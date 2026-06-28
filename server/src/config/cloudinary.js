import cloudinary from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ── Image upload (profile pictures, company logos) ───────────
const imageStorage = new CloudinaryStorage({
  cloudinary: cloudinary.v2,
  params: {
    folder: "careerconnect/images",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    resource_type: "image",
  },
});

// ── Document upload (resumes) ────────────────────────────────
const documentStorage = new CloudinaryStorage({
  cloudinary: cloudinary.v2,
  params: {
    folder: "careerconnect/resumes",
    allowed_formats: ["pdf", "doc", "docx"],
    resource_type: "raw",
  },
});

// ── Mixed upload (profile pages with both image + doc fields)
const mixedStorage = new CloudinaryStorage({
  cloudinary: cloudinary.v2,
  params: (req, file) => {
    if (file.fieldname === "resume") {
      return {
        folder: "careerconnect/resumes",
        resource_type: "raw",
        allowed_formats: ["pdf", "doc", "docx"],
      };
    }
    return {
      folder: "careerconnect/images",
      resource_type: "image",
      allowed_formats: ["jpg", "jpeg", "png", "webp"],
    };
  },
});

export const uploadImage = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const uploadDocument = multer({
  storage: documentStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

export const uploadFields = multer({
  storage: mixedStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

export default cloudinary.v2;
