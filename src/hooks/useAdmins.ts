// frontend/src/hooks/useAdmins.ts
import { useState, useEffect } from 'react';
import { adminService } from '@/api/admin.service';
import type { Admin } from '@/types/admin.types';

export const useAdmins = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const data = await adminService.fetchAdmins();
      setAdmins(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch admins');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return { admins, loading, error, refetch: fetchAdmins };
};
