// src/hooks/useUsers.ts
import { useState, useEffect, useCallback, useRef } from 'react';
import { userService } from '@/api/user.service'; 
import type { User, UserFilters, UsersResponse } from '../types/user.types';

interface UseUsersReturn {
  users: User[];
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
  params: UserFilters;
  updateParams: (newParams: Partial<UserFilters>) => void;
  changePage: (page: number) => void;
  refresh: () => void;
}

export const useUsers = (
  page: number = 1,
  limit: number = 10,
  initialFilters: UserFilters = {}
): UseUsersReturn => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: page,
    limit: limit,
    total: 0,
    totalPages: 0,
  });
  const [params, setParams] = useState<UserFilters>({
    page: page,
    limit: limit,
    ...initialFilters,
  });

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // ✅ NEW: Sync initialFilters with params whenever filters change
  useEffect(() => {
    setParams((prev) => ({
      ...prev,
      ...initialFilters,
      page: 1, // Reset to page 1 when filters change
    }));
  }, [initialFilters]);

  // ✅ Sync external page/limit changes
  useEffect(() => {
    setParams((prev) => ({
      ...prev,
      page: page,
      limit: limit,
    }));
  }, [page, limit]);

  const fetchUsers = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
     
      const response: any = await userService.fetchUsers(
        params.page || 1,
        params.limit || 10,
        params // ✅ Pass all params including filters
      );
      console.log('response 123:', response)
      setUsers(response.data);
      setPagination({
        page: response.pagination.page,
        limit: response.pagination.limit,
        total: response.pagination.total,
        totalPages: response.pagination.totalPages,
      });
    } catch (err: any) {
      if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
        const message = err.response?.data?.message || 'Failed to fetch users';
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      fetchUsers();
    }, 500);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchUsers]);

  const updateParams = (newParams: Partial<UserFilters>) => {
    console.log('updateParams params : ', newParams);
    setParams((prev) => ({ ...prev, ...newParams, page: 1 }));
  };

  const changePage = (newPage: number) => {
    console.log('changePage newPage : ', newPage);
    setParams((prev) => ({ ...prev, page: newPage }));
  };

  const refresh = () => {
    console.log('refresh called');
    fetchUsers();
  };

  const refetch = () => {
    console.log('refetch called');
    fetchUsers();
  };

  return {
    users,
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
