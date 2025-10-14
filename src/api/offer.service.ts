import { http } from '@/api/client';
import type {
  Offer,
  OffersResponse,
  CreateOfferPayload,
  UpdateOfferPayload,
  OfferFilters,
} from '@/types/offer.types';

const API_VERSION = 'v1';

class OfferService {
  private basePath = `/${API_VERSION}/offers`;

  /**
   * Fetch all offers with filters (Admin only)
   */
  async fetchAllOffers(
    page: number = 1,
    limit: number = 10,
    filters?: OfferFilters
  ): Promise<OffersResponse> {
    const params: any = { page, limit };

    const serialize = (value: any): string => {
      if (Array.isArray(value)) return value.join(',');
      return value;
    };

    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = serialize(filters.status);
    if (filters?.vendor_id) params.vendor_id = serialize(filters.vendor_id);
    if (filters?.offer_type) params.offer_type = serialize(filters.offer_type);
    if (filters?.target_audience)
      params.target_audience = serialize(filters.target_audience);
    if (filters?.sort_order) params.sort_order = filters.sort_order;
    if (typeof filters?.includeDeleted === 'boolean')
      params.includeDeleted = filters.includeDeleted;

    const response = await http.get<OffersResponse>(`${this.basePath}/all`, {
      params,
    });
    return response.data;
  }

  /**
   * Fetch offers for specific vendor (Vendor only)
   */
  async fetchVendorOffers(
    page: number = 1,
    limit: number = 10,
    filters?: OfferFilters
  ): Promise<OffersResponse> {
    const params: any = { page, limit };

    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = filters.status;

    const response = await http.get<OffersResponse>(
      `${this.basePath}/vendor`,
      { params }
    );
    return response.data;
  }

  /**
   * Create new offer
   */
  async createOffer(payload: CreateOfferPayload): Promise<Offer> {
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

    const response = await http.post<Offer>(this.basePath, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  }

  /**
   * Update offer
   */
  async updateOffer(
    id: string,
    payload: UpdateOfferPayload
  ): Promise<Offer> {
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

    const response = await http.put<Offer>(`${this.basePath}/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  }

  /**
   * Soft delete offer
   */
  async deleteOffer(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/soft`);
  }

  /**
   * Hard delete offer (Admin only)
   */
  async hardDeleteOffer(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/hard`);
  }

  /**
   * Manually activate offer (Admin only)
   */
  async activateOffer(id: string): Promise<Offer> {
    const response = await http.post<Offer>(`${this.basePath}/${id}/activate`);
    return response.data;
  }

  /**
   * Manually deactivate offer (Admin only)
   */
  async deactivateOffer(id: string): Promise<Offer> {
    const response = await http.post<Offer>(
      `${this.basePath}/${id}/deactivate`
    );
    return response.data;
  }

  /**
   * Approve offer (Admin only)
   */
  async approveOffer(id: string): Promise<Offer> {
    const response = await http.post<Offer>(`${this.basePath}/${id}/approve`);
    return response.data;
  }

  /**
   * Mark offer as paid (Admin custom action via update)
   */
  async markAsPaid(id: string): Promise<Offer> {
    const response = await http.put<Offer>(`${this.basePath}/${id}`, {
      is_paid_offer: true,
    });
    return response.data;
  }

  /**
   * Mark offer as unpaid (Admin custom action via update)
   */
  async markAsUnpaid(id: string): Promise<Offer> {
    const response = await http.put<Offer>(`${this.basePath}/${id}`, {
      is_paid_offer: false,
    });
    return response.data;
  }
}

export const offerService = new OfferService();
