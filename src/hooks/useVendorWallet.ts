import { useState, useEffect } from 'react';
import { vendorService } from '@/api/vendor.service';
import type { WalletDetails } from '@/types/vendor.types';

interface UseVendorWalletReturn {
  wallet: WalletDetails | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useVendorWallet = (vendorId: string | null): UseVendorWalletReturn => {
  const [wallet, setWallet] = useState<WalletDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWallet = async () => {
    if (!vendorId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await vendorService.getVendorWallet(vendorId);
      setWallet(response);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch wallet details';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, [vendorId]);

  return {
    wallet,
    loading,
    error,
    refetch: fetchWallet,
  };
};
