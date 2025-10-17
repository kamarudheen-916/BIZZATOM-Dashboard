// frontend/src/types/permission.types.ts
export type Permission = string;

export interface PermissionGroup {
  label: string;
  permissions: {
    key: string;
    label: string;
    description: string;
  }[];
}

export interface AuthUser {
  userId: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  role_name: string;
  permissions: Permission[];
}
