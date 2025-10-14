import { useState, useEffect } from 'react';
import { vendorService } from '@/api/vendor.service';
import type { VendorDetails } from '@/types/vendor.types';

interface UseVendorDetailsReturn {
  vendor: VendorDetails | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useVendorDetails = (vendorId: string | null): UseVendorDetailsReturn => {
  const [vendor, setVendor] = useState<VendorDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVendor = async () => {
    if (!vendorId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await vendorService.getVendorById(vendorId);
      setVendor(response);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch vendor details';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendor();
  }, [vendorId]);

  return {
    vendor,
    loading,
    error,
    refetch: fetchVendor,
  };
};
