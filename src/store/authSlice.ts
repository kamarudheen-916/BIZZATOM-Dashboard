// src/store/authSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import * as authApi from "@/api/auth";
import type { AuthUser } from "@/types/auth.types"; 

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
  isBootstrapped: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  status: "idle",
  isBootstrapped: false,
};

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await authApi.login(data);
      return res; // { user, access_token, refresh_token }
    } catch (e: any) {
      return rejectWithValue(e?.response?.data?.message ?? "Login failed");
    }
  }
);

export const refresh = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authApi.refresh();
      return res;
    } catch (e: any) {
      if (e?.response?.data?.is_token_expired) {
        return rejectWithValue("Session expired");
      }
      return rejectWithValue("Failed to refresh token");
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
  await authApi.logout();
});

export const initAuth = createAsyncThunk(
  "auth/init",
  async (_, { dispatch }) => {
    const accessToken = localStorage.getItem("access_token");
    const storedUser = localStorage.getItem("user");
    
    if (accessToken) {
      dispatch(setToken(accessToken));
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          dispatch(setUser(parsedUser));
        } catch (error) {
          console.error("Failed to parse stored user:", error);
        }
      }
      
      try {
        await dispatch(refresh()).unwrap();
      } catch {
        dispatch(logout());
      }
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string | null>) {
      state.accessToken = action.payload;
    },
    setUser(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (s) => {
        s.status = "loading";
        s.error = undefined;
      })
      .addCase(login.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.user = a.payload.user;
        s.accessToken = a.payload.access_token ?? null;

        localStorage.setItem("access_token", a.payload.access_token ?? "");
        localStorage.setItem("refresh_token", a.payload.refresh_token ?? "");
        localStorage.setItem("user", JSON.stringify(a.payload.user));
      })
      .addCase(login.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.payload as string;
      })
      .addCase(refresh.fulfilled, (s, a) => {
        localStorage.setItem("access_token", a.payload.access_token ?? "");
        localStorage.setItem("refresh_token", a.payload.refresh_token ?? "");

        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          try {
            s.user = JSON.parse(storedUser);
          } catch (error) {
            console.error("Failed to parse user on refresh:", error);
          }
        }
        
        s.accessToken = a.payload.access_token ?? s.accessToken;
        s.status = "succeeded";
      })
      .addCase(refresh.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.payload as string;

        if (a.payload === "Session expired") {
          s.user = null;
          s.accessToken = null;
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("user");
        }
      })
      .addCase(logout.fulfilled, (s) => {
        s.user = null;
        s.accessToken = null;
        s.status = "idle";
        s.error = undefined;
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");
      })
      .addCase(initAuth.fulfilled, (s) => {
        s.isBootstrapped = true;
      })
      .addCase(initAuth.rejected, (s) => {
        s.isBootstrapped = true;
      });
  },
});

export const { setToken, setUser } = authSlice.actions;
export default authSlice.reducer;
