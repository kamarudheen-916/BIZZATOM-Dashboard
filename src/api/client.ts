// src/api/client.ts
import axios from "axios";
import { API_URL, USE_COOKIES } from "@/config/env";
import { store } from "@/store";
import { refresh, logout } from "@/store/authSlice";
import { startLoading, stopLoading } from "@/store/loaderSlice";

export const http = axios.create({
  baseURL: API_URL,
  withCredentials: USE_COOKIES,
});

// Attach Authorization header when using bearer tokens; start loader
http.interceptors.request.use(
  (config) => {
    store.dispatch(startLoading());
    if (!USE_COOKIES) {
      const token = store.getState().auth.accessToken;
      if (token) config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    store.dispatch(stopLoading());
    return Promise.reject(error);
  }
);

let refreshing: Promise<any> | null = null;

http.interceptors.response.use(
  (res) => {
    store.dispatch(stopLoading());
    return res;
  },
  async (error) => {
    store.dispatch(stopLoading());

    const { response, config } = error;

    // Direct logout for expired refresh token
    if (response?.status === 401 && response?.data?.is_token_expired) {
      store.dispatch(logout());
      window.location.href = "/login";
      return Promise.reject(error);
    }
    // If we receive 401 but haven't retried, attempt token refresh
    if (response?.status === 401 && !config.__isRetryRequest) {
      try {
        if (!refreshing) refreshing = store.dispatch(refresh()).unwrap();
        await refreshing; // obtain new access token
        refreshing = null;
        config.__isRetryRequest = true;
        store.dispatch(startLoading());
        return http(config); // retry original request
      } catch (err: any) {
        refreshing = null;
        if (err === "Session expired" || response?.data?.is_token_expired) {
          store.dispatch(logout());
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);
