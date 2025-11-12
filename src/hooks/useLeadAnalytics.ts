import { useState, useEffect } from 'react';
import { http } from '@/api/client';

interface LeadStats {
  totalLeads: number;
  assignedLeads: number;
  unassignedLeads: number;
  pendingLeads: number;
  acceptedToday: number;
  acceptanceRate: number;
  rejectionRate: number;
  activeTelecallers: number;
  statusDistribution: {
    status: string;
    count: number;
    percentage: number;
  }[];
  telecallerPerformance: {
    telecallerId: string;
    telecallerName: string;
    totalAssigned: number;
    accepted: number;
    rejected: number;
    pending: number;
    trail: number;
    completionRate: number;
  }[];
}

export const useLeadAnalytics = () => {
  const [leadStats, setLeadStats] = useState<LeadStats | null>(null);
  const [loadingLeads, setLoadingLeads] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeadAnalytics = async () => {
    try {
      setLoadingLeads(true);
      // ✅ Use your existing endpoint
      const response = await http.get<LeadStats>('/v1/leads/analytics/dashboard');
      setLeadStats(response.data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch lead analytics');
      console.error('Lead analytics error:', err);
    } finally {
      setLoadingLeads(false);
    }
  };

  useEffect(() => {
    fetchLeadAnalytics();
  }, []);

  return {
    leadStats,
    loadingLeads,
    error,
    refetch: fetchLeadAnalytics,
  };
};
