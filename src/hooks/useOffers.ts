import { useState, useEffect, useCallback } from 'react';
import { offerService } from '@/api/offer.service';
import type { Offer, OfferFilters, OffersResponse } from '@/types/offer.types';

interface UseOffersReturn {
  offers: Offer[];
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

export const useOffers = (
  page: number = 1,
  limit: number = 10,
  filters?: OfferFilters,
  isVendorView: boolean = false
): UseOffersReturn => {
  const [offers, setOffers] = useState<OffersResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response: OffersResponse = isVendorView
        ? await offerService.fetchVendorOffers(page, limit, filters)
        : await offerService.fetchAllOffers(page, limit, filters);
      setOffers(response);
      setMeta({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
      });

    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch offers';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [page, limit, JSON.stringify(filters), isVendorView]);

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  return {
    offers: offers?.data || [],
    loading,
    error,
    refetch: fetchOffers,
    meta,
  };
};
