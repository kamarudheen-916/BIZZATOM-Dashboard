import { useState, useEffect, useCallback } from 'react';
import { approvalService } from '@/api/approval.service';
import type { ApprovalHistory, ApprovalFilters, ApprovalsResponse } from '@/types/approval.types';

interface UseApprovalsReturn {
  approvals: ApprovalHistory[];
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

export const useApprovals = (
  page: number = 1,
  limit: number = 10,
  filters?: ApprovalFilters,
  isVendorView: boolean = false
): UseApprovalsReturn => {
  const [approvals, setApprovals] = useState<ApprovalHistory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchApprovals = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response: ApprovalsResponse = isVendorView
      ? await approvalService.fetchVendorApprovals(page, limit, filters)
      : await approvalService.fetchAllApprovals(page, limit, filters);
      setApprovals(response.data);
      setMeta({
        page: response.pagination.page,
        limit: response.pagination.limit,
        total: response.pagination.total,
        totalPages: response.pagination.totalPages,
      });
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch approvals';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [page, limit, JSON.stringify(filters), isVendorView]);

  useEffect(() => {
    fetchApprovals();
  }, [fetchApprovals]);

  return {
    approvals,
    loading,
    error,
    refetch: fetchApprovals,
    meta,
  };
};
