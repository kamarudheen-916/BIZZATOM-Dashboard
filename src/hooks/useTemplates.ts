import { useState, useEffect } from 'react';
import { notificationService } from '@/api/notification.service';
import type { NotificationTemplate } from '@/types/notification.types';

export const useTemplates = () => {
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await notificationService.getTemplates();
      setTemplates(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch templates');
      console.error('Failed to fetch templates:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return { templates, loading, error, refetch: fetchTemplates };
};
