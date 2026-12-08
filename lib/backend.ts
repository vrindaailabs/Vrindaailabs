const BACKEND_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"
).replace(/\/$/, "");

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  `${BACKEND_URL}/api`;

export default BACKEND_URL;
