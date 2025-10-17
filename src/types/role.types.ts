// src/types/role.types.ts
export interface Role {
  id: string;
  name: string;
  slug: string;
  description: string;
  permissions: string[];
  is_system_role: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateRolePayload {
  name: string;
  slug: string;
  description: string;
  permissions: string[];
  is_system_role?: boolean;
}

export interface UpdateRolePayload {
  name?: string;
  slug?: string;
  description?: string;
  permissions?: string[];
}

export interface PermissionGroup {
  label: string;
  permissions: {
    key: string;
    label: string;
    description: string;
  }[];
}

export interface PermissionGroups {
  [key: string]: PermissionGroup;
}
