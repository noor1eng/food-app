import axios from "axios";

// Set NEXT_PUBLIC_API_URL when the backend is deployed (e.g. https://my-api.onrender.com).
// Falls back to the local backend for development.
const ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export const api = axios.create({
  baseURL: `${ORIGIN}/api/v1/`,
});
export const API = `${ORIGIN}/api/v1/`;
export const IMAGE_BASE = `${ORIGIN}/images/`;
export const imageUrl = (name) => `${IMAGE_BASE}${encodeURIComponent(name)}`;
export const login = "login";
export const register = "register";
