import { http } from '@/api/client';
import type { FavoriteUsersResponse } from '@/types/favorite.types';

const API_VERSION = 'v1';

class FavoriteShopsService {
  private basePath = `/${API_VERSION}/vendors`;

  /**
   * Get users who favorited this vendor
   * ⚠️ Backend needs endpoint: GET /vendors/:vendorId/favorite-users
   */
  async getFavoriteUsers(
    vendorId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<FavoriteUsersResponse> {
    const response = await http.get<FavoriteUsersResponse>(
      `${this.basePath}/${vendorId}/favorite-users`,
      {
        params: { page, limit },
      }
    );
    return response.data;
  }

  /**
   * Remove user from vendor's favorites (Admin action)
   * ⚠️ Backend needs endpoint: DELETE /vendors/:vendorId/favorite-users/:userId
   */
  async removeFavoriteUser(vendorId: string, userId: string): Promise<void> {
    await http.delete(
      `${this.basePath}/${vendorId}/favorite-users/${userId}`
    );
  }
}

export const favoriteShopsService = new FavoriteShopsService();
