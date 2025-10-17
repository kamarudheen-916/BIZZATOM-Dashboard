// src/api/role.service.ts
import { http } from './client';
import type { Role, CreateRolePayload, UpdateRolePayload, PermissionGroups } from '@/types/role.types';

class RoleService {
  private basePath = '/v1/roles';

  async fetchRoles(): Promise<Role[]> {
    const response = await http.get<Role[]>(this.basePath);
    return response.data;
  }

  async getRoleById(id: string): Promise<Role> {
    const response = await http.get<Role>(`${this.basePath}/${id}`);
    return response.data;
  }

  async createRole(payload: CreateRolePayload): Promise<Role> {
    const response = await http.post<{ message: string; data: Role }>(
      this.basePath,
      payload
    );
    return response.data.data;
  }

  async updateRole(id: string, payload: UpdateRolePayload): Promise<void> {
    await http.patch(`${this.basePath}/${id}`, payload);
  }

  async deleteRole(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}`);
  }

  async getAllPermissions(): Promise<{ permissions: string[]; groups: PermissionGroups }> {
    const response = await http.get<{ permissions: string[]; groups: PermissionGroups }>(
      `${this.basePath}/permissions/all`
    );
    return response.data;
  }
}

export const roleService = new RoleService();
