import { useState, useEffect } from 'react';
import { dashboardService } from '@/api/dashboard.service';
import type { DashboardStats, ChartData } from '@/types/dashboard.types';

interface UseDashboardReturn {
  stats: DashboardStats | null;
  chartData: ChartData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useDashboard = (): UseDashboardReturn => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [statsData, chartsData] = await Promise.all([
        dashboardService.fetchDashboardStats(),
        dashboardService.fetchChartData(),
      ]);
      
      setStats(statsData);
      setChartData(chartsData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { stats, chartData, loading, error, refetch: fetchData };
};
