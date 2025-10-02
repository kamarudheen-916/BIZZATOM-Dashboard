// src/hooks/useAuth.ts
import { useSelector } from "react-redux";
import type { RootState } from "@/store";

export function useAuth() {
  const { user, accessToken, status, isBootstrapped } = useSelector((s: RootState) => s.auth);
  const isAuthenticated = Boolean(user);
  return { user, accessToken, status, isAuthenticated, isBootstrapped };
}
