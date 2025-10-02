// src/api/client.ts
import axios from "axios";
import { API_URL, USE_COOKIES } from "@/config/env";
import { store } from "@/store";
import { refresh, logout } from "@/store/authSlice";

export const http = axios.create({
  baseURL: API_URL,
  withCredentials: USE_COOKIES, // needed for httpOnly cookie approach
});

// Attach Authorization header when using bearer tokens
http.interceptors.request.use((config) => {
  if (!USE_COOKIES) {
    const token = store.getState().auth.accessToken;
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshing: Promise<any> | null = null;
http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const { response, config } = error;
    if (response?.status === 401 && !config.__isRetryRequest) {
      try {
        if (!refreshing) refreshing = store.dispatch(refresh()).unwrap();
        await refreshing; // get new token or cookie
        refreshing = null;
        config.__isRetryRequest = true;
        return http(config);
      } catch (err: any) {
        console.log('error : in axios :', err)
        refreshing = null;
        // Handle session expiration explicitly
        if (err === "Session expired" || response?.data?.is_token_expired) {
          store.dispatch(logout()); // clear redux + localStorage
          window.location.href = "/login"; // redirect to login
        }
      }
    }
    return Promise.reject(error);
  }
);
