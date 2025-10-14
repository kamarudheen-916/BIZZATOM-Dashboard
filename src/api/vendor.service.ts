import { http } from '@/api/client';
import type {
  Vendor,
  VendorDetails,
  VendorsResponse,
  CreateVendorPayload,
  UpdateVendorPayload,
  VendorFilters,
  WalletDetails,
} from '@/types/vendor.types';

const API_VERSION = 'v1';

class VendorService {
  private basePath = `/${API_VERSION}/vendors`;

  /**
   * Fetch all vendors with filters and pagination
   */
  async fetchVendors(
    page: number = 1,
    limit: number = 10,
    filters?: VendorFilters
  ): Promise<VendorsResponse> {
    const params: any = { page, limit };

    // Helper to serialize arrays as comma-separated strings
    const serialize = (value: any): string => {
      if (Array.isArray(value)) return value.join(',');
      return value;
    };

    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = filters.status;
    if (filters?.country) params.country = serialize(filters.country);
    if (filters?.state) params.state = serialize(filters.state);
    if (filters?.district) params.district = serialize(filters.district);
    if (filters?.city) params.city = serialize(filters.city);
    if (filters?.date_from) params.date_from = filters.date_from;
    if (filters?.date_to) params.date_to = filters.date_to;
    if (filters?.discount_percentage_from)
      params.discount_percentage_from = filters.discount_percentage_from;
    if (filters?.discount_percentage_to)
      params.discount_percentage_to = filters.discount_percentage_to;
    if (filters?.approved_by)
      params.approved_by = serialize(filters.approved_by);
    if (filters?.rating_from) params.rating_from = filters.rating_from;
    if (filters?.rating_to) params.rating_to = filters.rating_to;
    if (filters?.category) params.category = serialize(filters.category);
    if (filters?.sort_order) params.sort_order = filters.sort_order;
    if (typeof filters?.includeDeleted === 'boolean')
      params.includeDeleted = filters.includeDeleted;

    const response = await http.get<VendorsResponse>(this.basePath, { params });
    return response.data;
  }

  /**
   * Fetch all vendors including deleted ones
   */
  async fetchAllVendors(
    page: number = 1,
    limit: number = 10,
    filters?: VendorFilters
  ): Promise<VendorsResponse> {
    const params: any = { page, limit, includeDeleted: true };

    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = filters.status;

    const response = await http.get<VendorsResponse>(`${this.basePath}/all`, {
      params,
    });
    return response.data;
  }

  /**
   * Get single vendor by ID
   */
  async getVendorById(id: string): Promise<VendorDetails> {
    const response = await http.get<VendorDetails>(`${this.basePath}/${id}`);
    return response.data;
  }

  /**
   * Create new vendor (Admin only)
   */
  async createVendor(payload: CreateVendorPayload): Promise<Vendor> {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'logo' && value instanceof File) {
          formData.append('logo', value);
        } else if (key === 'business_hours' && typeof value === 'object') {
          formData.append('business_hours', JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.post<Vendor>(this.basePath, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  }

  /**
   * Update vendor (Admin or vendor completing profile)
   */
  async updateVendor(
    id: string,
    payload: UpdateVendorPayload
  ): Promise<Vendor> {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'logo' && value instanceof File) {
          formData.append('logo', value);
        } else if (key === 'business_hours' && typeof value === 'object') {
          formData.append('business_hours', JSON.stringify(value));
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.patch<Vendor>(
      `${this.basePath}/${id}`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    return response.data;
  }

  /**
   * Block vendor (change status to BLOCKED)
   */
  async blockVendor(id: string): Promise<Vendor> {
    const response = await http.patch<Vendor>(`${this.basePath}/${id}`, {
      status: 'blocked',
    });
    return response.data;
  }

  /**
   * Unblock vendor (change status to ACTIVE)
   */
  async unblockVendor(id: string): Promise<Vendor> {
    const response = await http.patch<Vendor>(`${this.basePath}/${id}`, {
      status: 'active',
    });
    return response.data;
  }

  /**
   * Activate vendor (approve pending vendor)
   */
  async activateVendor(id: string): Promise<Vendor> {
    const response = await http.patch<Vendor>(`${this.basePath}/${id}`, {
      status: 'active',
    });
    return response.data;
  }

  /**
   * Reject vendor (change status to REJECTED)
   */
  async rejectVendor(id: string): Promise<Vendor> {
    const response = await http.patch<Vendor>(`${this.basePath}/${id}`, {
      status: 'rejected',
    });
    return response.data;
  }

  /**
   * Soft delete vendor
   */
  async softDeleteVendor(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/soft`);
  }

  /**
   * Hard delete vendor
   */
  async hardDeleteVendor(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/hard`);
  }

  /**
   * Restore soft-deleted vendor
   */
  async restoreVendor(id: string): Promise<Vendor> {
    const response = await http.patch<Vendor>(`${this.basePath}/${id}/restore`);
    return response.data;
  }

  // ========================================
  // WALLET OPERATIONS (Backend needs to implement these)
  // ========================================

  /**
   * Get vendor wallet details
   * ⚠️ Backend endpoint needed: GET /vendors/:id/wallet
   */
  async getVendorWallet(vendorId: string): Promise<WalletDetails> {
    const response = await http.get<WalletDetails>(
      `/v1/users/${vendorId}/wallet`
    );
    return response.data;
  }

  /**
   * Add coins to vendor wallet
   * ⚠️ Backend endpoint needed: POST /vendors/:id/add-coins
   */
  async addCoins(vendorId: string, coins: number, reason?: string): Promise<WalletDetails> {
    const response = await http.post<WalletDetails>(
      `v1/admin/wallet/add-coins`,
      { points : coins, type: 'manual_adjustment', name: 'super admin', userId: vendorId }
    );
    return response.data;
  }

  /**
   * Deduct coins from vendor wallet
   * ⚠️ Backend endpoint needed: POST /vendors/:id/deduct-coins
   */
  async deductCoins(vendorId: string, coins: number, reason?: string): Promise<WalletDetails> {
    const response = await http.post<WalletDetails>(
      `v1/admin/wallet/deduct-coins`,
      { points: coins, userId: vendorId, name: 'super admin', type: 'manual_adjustment' }
    );
    return response.data;
  }

  /**
   * Get vendor wallet transactions
   * ⚠️ Backend endpoint needed: GET /vendors/:id/wallet/transactions
   */
  async getVendorTransactions(
    vendorId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<any> {
    const response = await http.get(
      `v1/admin/wallet/user/${vendorId}`,
      {
        params: { page, limit },
      }
    );
    return response.data;
  }
}

export const vendorService = new VendorService();
