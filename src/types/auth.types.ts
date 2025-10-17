// src/types/auth.types.ts (Create this new file)
export interface AuthUser {
  userId: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  role_name: string;
  permissions: string[];
}
