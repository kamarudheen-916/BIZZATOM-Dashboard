export interface DashboardStats {
  totalUsers: number;
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
  usersByRole: {
    users: number;
    vendors: number;
    admins: number;
    franchises: number;
  };
  totalVendors: number;
  pendingApprovals: number;
  approvedVendors: number;
  rejectedVendors: number;
  kycPendingVendors: number;
  kycVerifiedVendors: number;
  totalCategories: number;
  categoriesWithVendors: number;
  totalWalletBalance: number;
  coinsDistributedToday: number;
  coinsRedeemedToday: number;
  activeWallets: number;
  notificationsSentToday: number;
  notificationsSentThisWeek: number;
  recentRegistrations: RecentRegistration[];
  recentVendorApprovals: RecentApproval[];
}

export interface RecentRegistration {
  id: string;
  name: string;
  role: string;
  createdAt: string;
}

export interface RecentApproval {
  user_id: string;
  businessName: string;
  status: string;
  approvedAt: string;
}

export interface ChartData {
  userGrowth: UserGrowthPoint[];
  categoryDistribution: CategoryPoint[];
  walletTrend: any;
  vendorGrowth: any;
}

export interface UserGrowthPoint {
  date: string;
  users: number;
}

export interface CategoryPoint {
  categoryId: string;
  categoryName: string;
  vendorCount: number;
}
