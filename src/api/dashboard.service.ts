import { http } from '@/api/client';
import type { DashboardStats, ChartData } from '@/types/dashboard.types';

const API_VERSION = 'v1';

class DashboardService {
  private basePath = `/${API_VERSION}/dashboard`;

  /**
   * Fetch dashboard statistics
   */
  async fetchDashboardStats(): Promise<DashboardStats> {
    const response = await http.get<DashboardStats>(
      `${this.basePath}/admin-stats`
    );
    return response.data;
  }

  /**
   * Fetch chart data
   */
  async fetchChartData(): Promise<ChartData> {
    const response = await http.get<ChartData>(`${this.basePath}/charts`);
    return response.data;
  }
}

export const dashboardService = new DashboardService();
