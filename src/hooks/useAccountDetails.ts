import { useState, useEffect } from 'react';
import { accountDetailsService } from '@/api/account-details.service';
import type { AccountDetail } from '@/types/account-details.types';

interface UseAccountDetailsReturn {
  accountDetails: AccountDetail[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useAccountDetails = (userId?: string): UseAccountDetailsReturn => {
  const [accountDetails, setAccountDetails] = useState<AccountDetail[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAccountDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const response:any = await accountDetailsService.fetchAccountDetails(userId);
      setAccountDetails(response);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch account details';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccountDetails();
  }, [userId]);

  return {
    accountDetails,
    loading,
    error,
    refetch: fetchAccountDetails,
  };
};
