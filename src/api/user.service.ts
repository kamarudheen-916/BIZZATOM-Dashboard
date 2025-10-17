// src/services/userService.ts
import { http } from '@/api/client';
import type { 
  User, 
  UsersResponse, 
  CreateUserPayload, 
  UpdateUserPayload, 
  UserFilters, 
  Transaction, 
  WalletDetails, 
  ReferralInfo, 
  FavoriteShop 
} from '../types/user.types';

const API_VERSION = 'v1';

class UserService {
  private basePath = `/${API_VERSION}/users`;

  // ✅ Helper to serialize array params as comma-separated strings
  private serializeFilters(filters: UserFilters): Record<string, any> {
    const params: Record<string, any> = {};

    // Simple scalar values
    if (filters.search) params.search = filters.search;
    if (filters.status) params.status = filters.status;
    if (filters.date_from) params.date_from = filters.date_from;
    if (filters.date_to) params.date_to = filters.date_to;
    if (filters.age_from) params.age_from = filters.age_from;
    if (filters.age_to) params.age_to = filters.age_to;
    if (filters.birth_year) params.birth_year = filters.birth_year;
    if (filters.sort_order) params.sort_order = filters.sort_order;
    if (filters.includeDeleted !== undefined) params.includeDeleted = filters.includeDeleted;

    // ✅ Array values - join with comma
    if (filters.gender && filters.gender.length > 0) {
      params.gender = Array.isArray(filters.gender) 
        ? filters.gender.join(',') 
        : filters.gender;
    }
    
    if (filters.marital_status && filters.marital_status.length > 0) {
      params.marital_status = Array.isArray(filters.marital_status)
        ? filters.marital_status.join(',')
        : filters.marital_status;
    }
    
    if (filters.country && filters.country.length > 0) {
      params.country = Array.isArray(filters.country)
        ? filters.country.join(',')
        : filters.country;
    }
    
    if (filters.state && filters.state.length > 0) {
      params.state = Array.isArray(filters.state)
        ? filters.state.join(',')
        : filters.state;
    }
    
    if (filters.district && filters.district.length > 0) {
      params.district = Array.isArray(filters.district)
        ? filters.district.join(',')
        : filters.district;
    }
    
    if (filters.city && filters.city.length > 0) {
      params.city = Array.isArray(filters.city)
        ? filters.city.join(',')
        : filters.city;
    }

    return params;
  }

  async fetchUsers(
    page: number = 1,
    limit: number = 10,
    filters?: UserFilters
  ): Promise<UsersResponse> {
    const params: any = {
      page,
      limit,
    };

    // ✅ Merge serialized filters
    if (filters) {
      const serializedFilters = this.serializeFilters(filters);
      Object.assign(params, serializedFilters);
    }

    console.log('📤 Sending request with params:', params);

    const response = await http.get<UsersResponse>(this.basePath, { params });
    return response.data;
  }

  // ... rest of your methods remain the same
  async getUserById(id: string): Promise<User> {
    const response = await http.get<User>(`${this.basePath}/${id}`);
    return response.data;
  }

  async createUser(payload: CreateUserPayload): Promise<User> {
    const formData = new FormData();
    
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'profile_image' && value instanceof File) {
          formData.append('profile_image', value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.post<User>(this.basePath, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  async updateUser(id: string, payload: UpdateUserPayload): Promise<User> {
    const formData = new FormData();
    
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'profile_image' && value instanceof File) {
          formData.append('profile_image', value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.patch<User>(`${this.basePath}/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  }

  async deleteUser(id: string, hard: boolean = false): Promise<void> {
    const endpoint = hard ? 'hard' : 'soft';
    await http.delete(`${this.basePath}/${id}/${endpoint}`);
  }

  async restoreUser(id: string): Promise<User> {
    const response = await http.patch<User>(`${this.basePath}/${id}/restore`);
    return response.data;
  }

  async blockUser(id: string): Promise<User> {
    const response = await http.patch(`${this.basePath}/${id}/block`);
    return response.data;
  }

  async unblockUser(id: string): Promise<User> {
    const response = await http.patch(`${this.basePath}/${id}/unblock`);
    return response.data;
  }

  async addCoins(userId: string, coins: number): Promise<WalletDetails> {
    const response = await http.post<WalletDetails>(
      `${this.basePath}/${userId}/add-coins`,
      { coins }
    );
    return response.data;
  }
  
async deductCoins(userId: string, coins: number, reason?: string): Promise<WalletDetails> {
  const response = await http.post<WalletDetails>(
    'v1/admin/wallet/deduct-coins',
    { 
      points: coins, 
      userId: userId, 
      name: reason || 'Admin deduction', 
      type: 'manual_adjustment' 
    }
  );
  return response.data;
}


  async getUserTransactions(
    userId: string, 
    page: number = 1, 
    limit: number = 10
  ): Promise<{ data: Transaction[]; meta: any }> {
    const response = await http.get(`${this.basePath}/${userId}/wallet/transactions`, {
      params: { page, limit },
    });
    return response.data;
  }

  async getWalletDetails(userId: string): Promise<WalletDetails> {
    const response = await http.get<WalletDetails>(
      `${this.basePath}/${userId}/wallet`
    );
    return response.data;
  }

  async getReferralInfo(userId: string): Promise<ReferralInfo> {
    const response = await http.get<ReferralInfo>(
      `${this.basePath}/${userId}/referrals`
    );
    return response.data;
  }

  async getFavoriteShops(userId: string): Promise<FavoriteShop[]> {
    const response = await http.get<FavoriteShop[]>(
      `${this.basePath}/${userId}/favorite-shops`
    );
    return response.data;
  }

  async addFavoriteShop(userId: string, shopId: string): Promise<FavoriteShop> {
    const response = await http.post<FavoriteShop>(
      `${this.basePath}/${userId}/favorite-shops`,
      { shop_id: shopId }
    );
    return response.data;
  }

  async removeFavoriteShop(userId: string, shopId: string): Promise<void> {
    await http.delete(`${this.basePath}/${userId}/favorite-shops/${shopId}`);
  }

  async getCurrentUser(): Promise<User> {
    const response = await http.get<User>(`${this.basePath}/current-user`);
    return response.data;
  }

  async getWallet(): Promise<WalletDetails> {
    const response = await http.get<WalletDetails>(`${this.basePath}/get-wallet`);
    return response.data;
  }

  async completeProfile(payload: UpdateUserPayload): Promise<User> {
    const formData = new FormData();
    
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (key === 'profile_image' && value instanceof File) {
          formData.append('profile_image', value);
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    const response = await http.patch<User>(
      `${this.basePath}/complete-profile`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  }

  async updateCoordinates(latitude: number, longitude: number): Promise<User> {
    const response = await http.patch<User>(
      `${this.basePath}/update-coordinates`,
      { latitude, longitude }
    );
    return response.data;
  }

  async updateLogo(file: File): Promise<User> {
    const formData = new FormData();
    formData.append('logo', file);

    const response = await http.patch<User>(
      `${this.basePath}/update-logo`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  }

  async fetchAllUsers(
    page: number = 1,
    limit: number = 10,
    filters?: UserFilters
  ): Promise<UsersResponse> {
    const params: any = {
      page,
      limit,
      includeDeleted: true,
    };

    if (filters) {
      const serializedFilters = this.serializeFilters(filters);
      Object.assign(params, serializedFilters);
    }

    const response = await http.get<UsersResponse>(`${this.basePath}/all`, { params });
    return response.data;
  }
  
}

export const userService = new UserService();
