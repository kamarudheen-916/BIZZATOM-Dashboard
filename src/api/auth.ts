// src/api/auth.ts
import { http } from "./client";
import { USE_COOKIES } from "@/config/env";

export async function login(data: { email: string; password: string }) {
    // console.log(data);
  const res = await http.post("/auth/admin-login", data);
  // Expected backend response shape examples:
  // Cookie flow: { user }
  // Bearer flow: { user, accessToken, refreshToken? }
  return res.data;
}

export async function refresh() {
  const refresh_token = localStorage.getItem("refresh_token");
  if (!refresh_token && !USE_COOKIES)
    throw new Error("No refresh token available");
  try {
    const res = await http.post(
      "/auth/access-token",
      { refreshToken: refresh_token },
    );
    return res.data; // { access_token, refresh_token }
  } catch (error) {
    console.log('response error from axios 222 :', error)
    throw error;
  }
}


export async function logout() {
  await http.post("/auth/logout");
}
