// src/config/env.ts
export const isProd = import.meta.env.PROD;
export const API_URL =
  (import.meta.env.VITE_API_URL as string) ?? "http://localhost:8000/api";
export const USE_COOKIES =
  (import.meta.env.VITE_USE_COOKIES as string) === "true"; // if backend sets httpOnly cookies
