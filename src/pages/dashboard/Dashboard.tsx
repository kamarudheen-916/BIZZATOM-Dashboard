import React from 'react';
import {
  Users,
  Store,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Bell,
  BarChart3,
  RefreshCw,
  FileSpreadsheet,
  UserCheck,
  Clock,
} from 'lucide-react';
import { useDashboard } from '@/hooks/useDashboard';
import { useLeadAnalytics } from '@/hooks/useLeadAnalytics'; // ✅ NEW
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RecentTable } from '@/components/dashboard/RecentTable';
import { UserGrowthChart } from '@/components/dashboard/UserGrowthChart';
import { VendorGrowthChart } from '@/components/dashboard/VendorGrowthChart';
import { CategoryDistributionChart } from '@/components/dashboard/CategoryDistributionChart';
import { WalletTrendChart } from '@/components/dashboard/WalletTrendChart';
import { LeadStatusChart } from '@/components/dashboard/LeadStatusChart'; // ✅ NEW
import { TelecallerPerformanceTable } from '@/components/dashboard/TelecallerPerformanceTable';  // ✅ NEW
import { format } from 'date-fns';

export const Dashboard: React.FC = () => {
  const { stats, chartData, loading, error, refetch } = useDashboard();
  const { leadStats, loadingLeads } = useLeadAnalytics(); // ✅ NEW
  const [autoRefresh, setAutoRefresh] = React.useState(true);

  // Auto-refresh every 60 seconds
  React.useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      refetch();
    }, 60000);

    return () => clearInterval(interval);
  }, [autoRefresh, refetch]);

  if (error) {
    return (
      <div className="flex items-center justify-center py-12 text-red-600">
        <p>{error}</p>
      </div>
    );
  }

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  // Prepare recent registrations data
  const registrationRows = stats.recentRegistrations.map((reg, idx) => ({
    NO: idx + 1,
    Name: reg.name,
    Role: reg.role.charAt(0).toUpperCase() + reg.role.slice(1),
    'Joined Date': format(new Date(reg.createdAt), 'MMM dd, yyyy'),
  }));

  // Prepare recent approvals data
  const approvalRows = stats.recentVendorApprovals.map((approval, idx) => ({
    NO: idx + 1,
    'Business Name': approval.businessName,
    Status: approval.status.charAt(0).toUpperCase() + approval.status.slice(1),
    'Approved Date': approval.approvedAt
      ? format(new Date(approval.approvedAt), 'MMM dd, yyyy')
      : '-',
  }));

  return (
    <div className="space-y-6">
      {/* Header with Refresh */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your system overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            title="Refresh data"
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="w-4 h-4 rounded"
            />
            Auto-refresh
          </label>
        </div>
      </div>

      {/* ✅ LEAD MANAGEMENT STATS (NEW) */}
      {leadStats && (
        <>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Lead Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="Total Leads"
                value={leadStats.totalLeads}
                icon={FileSpreadsheet}
                bgColor="bg-blue-100"
                textColor="text-blue-600"
                navigateTo="/leads"
                clickable
              />
              <StatsCard
                title="Assigned Leads"
                value={leadStats.assignedLeads}
                icon={UserCheck}
                bgColor="bg-green-100"
                textColor="text-green-600"
                navigateTo="/leads?status=assigned"
                clickable
              />
              <StatsCard
                title="Pending Leads"
                value={leadStats.pendingLeads}
                icon={Clock}
                bgColor="bg-yellow-100"
                textColor="text-yellow-600"
                navigateTo="/leads?status=pending"
                clickable
              />
              <StatsCard
                title="Accepted Today"
                value={leadStats.acceptedToday}
                icon={CheckCircle}
                bgColor="bg-green-100"
                textColor="text-green-600"
                trend={{ value: leadStats.acceptedToday, direction: 'up' }}
              />
            </div>
          </div>

          {/* Lead Status Distribution Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LeadStatusChart data={leadStats.statusDistribution} />
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Acceptance Rate</span>
                  <span className="text-green-600 font-semibold">
                    {leadStats.acceptanceRate}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rejection Rate</span>
                  <span className="text-red-600 font-semibold">
                    {leadStats.rejectionRate}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Active Telecallers</span>
                  <span className="text-blue-600 font-semibold">
                    {leadStats.activeTelecallers}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Telecaller Performance Table */}
          <TelecallerPerformanceTable data={leadStats.telecallerPerformance} />
        </>
      )}

      {/* ✅ USER & VENDOR STATS (CLICKABLE) */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">User & Vendor Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Users"
            value={stats.totalUsers}
            icon={Users}
            bgColor="bg-blue-100"
            textColor="text-blue-600"
            trend={{ value: stats.newUsersThisMonth, direction: 'up' }}
            navigateTo="/users"
            clickable
          />
          <StatsCard
            title="Total Vendors"
            value={stats.totalVendors}
            icon={Store}
            bgColor="bg-orange-100"
            textColor="text-orange-600"
            trend={{ value: stats.approvedVendors, direction: 'up' }}
            navigateTo="/vendors"
            clickable
          />
          <StatsCard
            title="Pending Approvals"
            value={stats.pendingApprovals}
            icon={AlertCircle}
            bgColor="bg-yellow-100"
            textColor="text-yellow-600"
            navigateTo="/pending-approvals"
            clickable
          />
          <StatsCard
            title="KYC Verified"
            value={stats.kycVerifiedVendors}
            icon={CheckCircle}
            bgColor="bg-green-100"
            textColor="text-green-600"
            navigateTo="/vendors?kyc=verified"
            clickable
          />
        </div>
      </div>

      {/* Secondary Stats Grid (Clickable) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="New Users Today"
          value={stats.newUsersToday}
          icon={TrendingUp}
          bgColor="bg-purple-100"
          textColor="text-purple-600"
          navigateTo="/users?filter=today"
          clickable
        />
        <StatsCard
          title="Categories"
          value={stats.totalCategories}
          icon={BarChart3}
          bgColor="bg-pink-100"
          textColor="text-pink-600"
          navigateTo="/categories"
          clickable
        />
        <StatsCard
          title="Notifications Sent"
          value={stats.notificationsSentToday}
          icon={Bell}
          bgColor="bg-indigo-100"
          textColor="text-indigo-600"
          navigateTo="/notifications"
          clickable
        />
        <StatsCard
          title="Active Wallets"
          value={stats.activeWallets}
          icon={DollarSign}
          bgColor="bg-green-100"
          textColor="text-green-600"
        />
      </div>

      {/* Charts Grid (2x2) */}
      {chartData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <UserGrowthChart
            data={chartData.userGrowth}
            title="User Growth (Last 7 Days)"
          />
          <VendorGrowthChart
            data={chartData.vendorGrowth}
            title="Vendor Registrations (Last 7 Days)"
          />
          <CategoryDistributionChart
            data={chartData.categoryDistribution}
            title="Vendors by Category"
          />
          <WalletTrendChart
            data={chartData.walletTrend}
            title="Wallet Transactions (Last 7 Days)"
          />
        </div>
      )}

      {/* Recent Activities Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTable
          title="Recent Registrations"
          headers={['NO.', 'Name', 'Role', 'Joined Date']}
          rows={registrationRows}
          loading={loading}
          emptyMessage="No recent registrations"
        />
        <RecentTable
          title="Recent Vendor Approvals"
          headers={['NO.', 'Business Name', 'Status', 'Approved Date']}
          rows={approvalRows}
          loading={loading}
          emptyMessage="No recent approvals"
        />
      </div>
    </div>
  );
};
