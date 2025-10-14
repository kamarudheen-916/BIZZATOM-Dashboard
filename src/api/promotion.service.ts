import { http } from '@/api/client';
import type {
  Promotion,
  PromotionsResponse,
  CreatePromotionPayload,
  UpdatePromotionPayload,
  PromotionFilters,
} from '@/types/promotion.types';

const API_VERSION = 'v1';

class PromotionService {
  private basePath = `/${API_VERSION}/promotions`;

  /**
   * Fetch all promotions (Admin)
   */
  async fetchAllPromotions(
    page: number = 1,
    limit: number = 10,
    filters?: PromotionFilters
  ): Promise<PromotionsResponse> {
    const params: any = { page, limit };

    const serialize = (value: any): string => {
      if (Array.isArray(value)) return value.join(',');
      return value;
    };

    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = serialize(filters.status);
    if (filters?.vendor_id) params.vendor_id = serialize(filters.vendor_id);
    if (filters?.target_audience)
      params.target_audience = serialize(filters.target_audience);
    if (filters?.sort_order) params.sort_order = filters.sort_order;
    if (typeof filters?.includeDeleted === 'boolean')
      params.includeDeleted = filters.includeDeleted;

    const response = await http.get<PromotionsResponse>(
      `${this.basePath}/all`,
      { params }
    );
    return response.data;
  }

  /**
   * Fetch promotions for vendor
   */
  async fetchVendorPromotions(
    page: number = 1,
    limit: number = 10,
    filters?: PromotionFilters
  ): Promise<PromotionsResponse> {
    const params: any = { page, limit };

    if (filters?.search) params.search = filters.search;

    const response = await http.get<PromotionsResponse>(
      `${this.basePath}/vendor`,
      { params }
    );
    return response.data;
  }

  /**
   * Create promotion
   */
  async createPromotion(payload: CreatePromotionPayload): Promise<Promotion> {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'image' && value instanceof File) {
          formData.append('image', value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.post<Promotion>(this.basePath, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  }

  /**
   * Update promotion
   */
  async updatePromotion(
    id: string,
    payload: UpdatePromotionPayload
  ): Promise<Promotion> {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'image' && value instanceof File) {
          formData.append('image', value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.put<Promotion>(
      `${this.basePath}/${id}`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    return response.data;
  }

  /**
   * Soft delete promotion
   */
  async deletePromotion(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/soft`);
  }

  /**
   * Hard delete promotion (Admin only)
   */
  async hardDeletePromotion(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/hard`);
  }

  /**
   * Manually activate promotion (Admin)
   */
  async activatePromotion(id: string): Promise<Promotion> {
    const response = await http.post<Promotion>(
      `${this.basePath}/${id}/activate`
    );
    return response.data;
  }

  /**
   * Manually deactivate promotion (Admin)
   */
  async deactivatePromotion(id: string): Promise<Promotion> {
    const response = await http.post<Promotion>(
      `${this.basePath}/${id}/deactivate`
    );
    return response.data;
  }

  /**
   * Approve promotion (Admin)
   */
  async approvePromotion(id: string): Promise<Promotion> {
    const response = await http.post<Promotion>(
      `${this.basePath}/${id}/approve`
    );
    return response.data;
  }
}

export const promotionService = new PromotionService();
