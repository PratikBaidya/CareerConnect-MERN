import axios from "axios";

const apiRequest = axios.create({
  // In production VITE_API_URL is intentionally unset. Requests go through
  // Vercel's same-origin /api rewrite so auth cookies are not third-party.
  // Local development can set VITE_API_URL=http://localhost:5000.
  baseURL: `${import.meta.env.VITE_API_URL || ""}/api/`,
  withCredentials: true,
});

export default apiRequest;
