// frontend/src/types/admin.types.ts
export interface Admin {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  country_code: string;
  role: 'super_admin' | 'admin';
  status: 'active' | 'blocked' | 'pending' | 'deleted';
  created_at: string;
  last_login?: string;
  role_id?: string;
}

export interface Role {
  id: string;
  name: string;
  slug: string;
  description: string;
  permissions: string[];
  is_system_role: boolean;
  created_at: string;
}

export interface CreateAdminPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: 'admin' | 'super_admin';
  country_code: string;
  phone_number: string;
  role_id?: string;
}

export interface UpdateAdminPayload {
  first_name?: string;
  last_name?: string;
  email?: string;
  country_code?: string;
  phone_number?: string;
  role_id?: string;
}

export interface AdminsResponse {
  data: Admin[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
