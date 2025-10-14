import { useState, useEffect, useCallback } from 'react';
import { favoriteShopsService } from '@/api/favorite-shops.service';
import type { FavoriteUser } from '@/types/favorite.types';

interface UseFavoriteUsersReturn {
  favoriteUsers: FavoriteUser[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const useFavoriteUsers = (
  vendorId: string | null,
  page: number = 1,
  limit: number = 10
): UseFavoriteUsersReturn => {
  const [favoriteUsers, setFavoriteUsers] = useState<FavoriteUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchFavoriteUsers = useCallback(async () => {
    if (!vendorId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await favoriteShopsService.getFavoriteUsers(vendorId, page, limit);
      setFavoriteUsers(response.data);
      setMeta({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch favorite users';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [vendorId, page, limit]);

  useEffect(() => {
    fetchFavoriteUsers();
  }, [fetchFavoriteUsers]);

  return {
    favoriteUsers,
    loading,
    error,
    refetch: fetchFavoriteUsers,
    meta,
  };
};
