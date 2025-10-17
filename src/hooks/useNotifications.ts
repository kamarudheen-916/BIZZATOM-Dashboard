import { useState, useEffect } from 'react';
import { notificationService } from '@/api/notification.service';
import type { NotificationHistoryResponse } from '@/types/notification.types';

export const useNotifications = (page: number = 1, limit: number = 10, type?: string) => {
  const [data, setData] = useState<NotificationHistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await notificationService.getHistory(page, limit, type);
      setData(response);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch notifications');
      console.error('Failed to fetch notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [page, limit, type]);

  return {
    notifications: data?.data || [],
    pagination: data?.pagination,
    loading,
    error,
    refetch: fetchNotifications,
  };
};
