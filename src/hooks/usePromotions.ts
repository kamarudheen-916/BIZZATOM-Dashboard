import { useState, useEffect, useCallback } from 'react';
import { promotionService } from '@/api/promotion.service';
import type { Promotion, PromotionFilters, PromotionsResponse } from '@/types/promotion.types';

interface UsePromotionsReturn {
  promotions: Promotion[];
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

export const usePromotions = (
  page: number = 1,
  limit: number = 10,
  filters?: PromotionFilters,
  isVendorView: boolean = false
): UsePromotionsReturn => {
  const [promotions, setPromotions] = useState<PromotionsResponse>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchPromotions = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: PromotionsResponse = isVendorView
        ? await promotionService.fetchVendorPromotions(page, limit, filters)
        : await promotionService.fetchAllPromotions(page, limit, filters);

      setPromotions(response);
      setMeta({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch promotions';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [page, limit, JSON.stringify(filters), isVendorView]);

  useEffect(() => {
    fetchPromotions();
  }, [fetchPromotions]);

  return {
    promotions: promotions?.data || [],
    loading,
    error,
    refetch: fetchPromotions,
    meta,
  };
};
