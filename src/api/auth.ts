// src/api/auth.ts
import { http } from "./client";
import { USE_COOKIES } from "@/config/env";
import type { AuthUser } from "@/types/permission.types";

interface LoginResponse {
  access_token: string;
  refresh_token: string;
  user: AuthUser;
}

export async function login(data: { email: string; password: string }): Promise<LoginResponse> {
  const res = await http.post<LoginResponse>("/auth/admin-login", data);
  
  // Store tokens
  if (!USE_COOKIES) {
    localStorage.setItem("access_token", res.data.access_token);
    localStorage.setItem("refresh_token", res.data.refresh_token);
  }
  
  // Store user with permissions
  localStorage.setItem("user", JSON.stringify(res.data.user));
  
  return res.data;
}

export async function refresh() {
  const refresh_token = localStorage.getItem("refresh_token");
  if (!refresh_token && !USE_COOKIES)
    throw new Error("No refresh token available");
  try {
    const res = await http.post("/auth/access-token", { refreshToken: refresh_token });
    
    if (!USE_COOKIES && res.data.access_token) {
      localStorage.setItem("access_token", res.data.access_token);
    }
    
    return res.data;
  } catch (error) {
    console.log('response error from axios:', error);
    throw error;
  }
}

export async function logout() {
  try {
    await http.post("/auth/logout");
  } finally {
    // Clear all stored data
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
  }
}

// Get current user from localStorage
export function getCurrentUser(): AuthUser | null {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch (error) {
    console.error("Failed to parse user data:", error);
    return null;
  }
}
