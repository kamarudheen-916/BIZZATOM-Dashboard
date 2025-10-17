// frontend/src/api/admin.service.ts
import { http } from './client';
import type { Admin, CreateAdminPayload, UpdateAdminPayload, Role } from '@/types/admin.types';

class AdminService {
  private basePath = '/v1/admins';
  private rolesPath = '/v1/roles';

  async fetchAdmins(): Promise<Admin[]> {
    const response = await http.get<Admin[]>(this.basePath);
    return response.data;
  }

  async getAdminById(id: string): Promise<Admin> {
    const response = await http.get<Admin>(`${this.basePath}/${id}`);
    return response.data;
  }

  async createAdmin(payload: CreateAdminPayload): Promise<Admin> {
    const response = await http.post<{ message: string; data: Admin }>(
      this.basePath,
      payload
    );
    return response.data.data;
  }

  async updateAdmin(id: string, payload: UpdateAdminPayload): Promise<void> {
    await http.patch(`${this.basePath}/${id}`, payload);
  }

  async blockAdmin(id: string): Promise<void> {
    await http.patch(`${this.basePath}/${id}/block`);
  }

  async softDeleteAdmin(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/soft`);
  }

  async restoreAdmin(id: string): Promise<void> {
    await http.post(`${this.basePath}/${id}/restore`);
  }

  async hardDeleteAdmin(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/hard`);
  }

  // Roles
  async fetchRoles(): Promise<Role[]> {
    const response = await http.get<Role[]>(this.rolesPath);
    return response.data;
  }
}

export const adminService = new AdminService();
