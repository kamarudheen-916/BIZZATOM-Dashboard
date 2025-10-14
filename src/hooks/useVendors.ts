import { useState, useEffect, useCallback, useRef } from 'react';
import { vendorService } from '@/api/vendor.service';
import type { VendorDetails, VendorFilters, VendorsResponse } from '@/types/vendor.types';

interface UseVendorsReturn {
  vendors: VendorDetails[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  params: VendorFilters;
  updateParams: (newParams: Partial<VendorFilters>) => void;
  changePage: (page: number) => void;
  refresh: () => void;
}

export const useVendors = (
  initialPage: number = 1,
  initialLimit: number = 10,
  initialFilters: VendorFilters = {}
): UseVendorsReturn => {
  const [vendors, setVendors] = useState<VendorDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: initialLimit,
    total: 0,
    totalPages: 0,
  });
  const [params, setParams] = useState<VendorFilters>(() => ({
    page: initialPage,
    limit: initialLimit,
    ...initialFilters,
  }));

  // Track previous filter values to prevent infinite loops
  const prevFiltersRef = useRef<string>('');
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Sync initialFilters with params (with deep comparison)
  useEffect(() => {
    const filtersString = JSON.stringify(initialFilters);
    
    if (prevFiltersRef.current !== filtersString) {
      console.log('🔄 Filters changed, updating params:', initialFilters);
      prevFiltersRef.current = filtersString;
      
      setParams((prev) => ({
        page: 1, // Reset to page 1 when filters change
        limit: prev.limit,
        ...initialFilters,
      }));
    }
  }, [JSON.stringify(initialFilters)]);

  // Sync external page/limit changes
  useEffect(() => {
    setParams((prev) => ({
      ...prev,
      page: initialPage,
      limit: initialLimit,
    }));
  }, [initialPage, initialLimit]);

  const fetchVendors = useCallback(async () => {
    // Cancel previous request if still pending
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      console.log('🔍 Fetching vendors with params:', params);
      
      const response:any = await vendorService.fetchVendors(
        params.page || 1,
        params.limit || 10,
        params
      );

      setVendors(response.data);
      setPagination({
        page: response.pagination.page,
        limit: response.pagination.limit,
        total: response.pagination.total,
        totalPages: response.pagination.totalPages,
      });
    } catch (err: any) {
      // Don't set error if request was aborted
      if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
        const message = err.response?.data?.message || 'Failed to fetch vendors';
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }, [params.page, params.limit, JSON.stringify(params)]);

  useEffect(() => {
    // Clear existing timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Debounce the fetch - wait 500ms after user stops typing
    debounceTimer.current = setTimeout(() => {
      fetchVendors();
    }, 500);

    // Cleanup
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchVendors]);

  const updateParams = (newParams: Partial<VendorFilters>) => {
    console.log('updateParams params:', newParams);
    setParams((prev) => ({ ...prev, ...newParams, page: 1 }));
  };

  const changePage = (newPage: number) => {
    console.log('changePage newPage:', newPage);
    setParams((prev) => ({ ...prev, page: newPage }));
  };

  const refresh = () => {
    console.log('refresh called');
    fetchVendors();
  };

  const refetch = () => {
    console.log('refetch called');
    fetchVendors();
  };

  return {
    vendors,
    loading,
    error,
    refetch,
    meta: pagination,
    pagination,
    params,
    updateParams,
    changePage,
    refresh,
  };
};
