import { useState, useEffect } from 'react';
import { http } from '@/api/client';

interface TelecallerStats {
  telecallerId: string;
  telecallerName: string;
  totalAssigned: number;
  pending: number;
  acceptedToday: number;
  trail: number;
  myAcceptanceRate: number;
  myRejectionRate: number;
  myStatusDistribution: {
    status: string;
    count: number;
  }[];
  recentLeads: {
    id: string;
    customer_name: string;
    mobile: string;
    city: string;
    verification_status: string;
    last_called_at: string | null;
    assigned_at: string;
  }[];
}

export const useTelecallerAnalytics = (telecallerId: string) => {
  const [telecallerStats, setTelecallerStats] = useState<TelecallerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTelecallerAnalytics = async () => {
    if (!telecallerId) {
      setError('Telecaller ID is required');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await http.get<TelecallerStats>(
        `/v1/leads/analytics/telecaller/${telecallerId}`
      );
      setTelecallerStats(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch telecaller analytics');
      console.error('Telecaller analytics error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelecallerAnalytics();
  }, [telecallerId]);

  return {
    telecallerStats,
    loading,
    error,
    refetch: fetchTelecallerAnalytics,
  };
};
