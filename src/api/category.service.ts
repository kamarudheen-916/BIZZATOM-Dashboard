import { http } from '@/api/client';
import type {
  Category,
  CategoriesResponse,
  CreateCategoryPayload,
  UpdateCategoryPayload,
  CategoryFilters,
} from '@/types/category.types';

const API_VERSION = 'v1';

class CategoryService {
  private basePath = `/${API_VERSION}/categories`;

  /**
   * Fetch all active categories (public endpoint - no auth required)
   */
  async fetchCategories(): Promise<Category[]> {
    const response = await http.get<Category[]>(this.basePath);
    return response.data;
  }

  /**
   * Fetch all categories including deleted (Super Admin only)
   */
  async fetchAllCategories(): Promise<Category[]> {
    const response = await http.get<Category[]>(`${this.basePath}/all`);
    return response.data;
  }

  /**
   * Get single category by ID
   */
  async getCategoryById(id: string): Promise<Category> {
    const response = await http.get<Category>(`${this.basePath}/${id}`);
    return response.data;
  }

  /**
   * Create new category (Super Admin only)
   */
  async createCategory(payload: CreateCategoryPayload): Promise<{ message: string }> {
    const response = await http.post<{ message: string }>(this.basePath, payload);
    return response.data;
  }

  /**
   * Update category (Super Admin only)
   */
  async updateCategory(
    id: string,
    payload: UpdateCategoryPayload
  ): Promise<{ message: string }> {
    const response = await http.patch<{ message: string }>(
      `${this.basePath}/${id}`,
      payload
    );
    return response.data;
  }

  /**
   * Toggle category active status (Super Admin only)
   */
  async toggleStatus(id: string): Promise<{ message: string }> {
    const response = await http.patch<{ message: string }>(
      `${this.basePath}/${id}/change-status`
    );
    return response.data;
  }

  /**
   * Soft delete category (Super Admin only)
   */
  async softDeleteCategory(id: string): Promise<{ message: string }> {
    const response = await http.delete<{ message: string }>(
      `${this.basePath}/${id}/soft`
    );
    return response.data;
  }

  /**
   * Hard delete category (Super Admin only)
   */
  async hardDeleteCategory(id: string): Promise<{ message: string }> {
    const response = await http.delete<{ message: string }>(
      `${this.basePath}/${id}/hard`
    );
    return response.data;
  }

  /**
   * Restore soft-deleted category (Super Admin only)
   */
  async restoreCategory(id: string): Promise<{ message: string }> {
    const response = await http.patch<{ message: string }>(
      `${this.basePath}/${id}/restore`
    );
    return response.data;
  }
}

export const categoryService = new CategoryService();
