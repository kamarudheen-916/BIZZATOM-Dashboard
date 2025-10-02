import React from 'react';
import { StatsCard } from '@/components/StartsCard'; 
import { Chart } from '@/components/Chart';
import { RecentActivity } from '@/components/RecentActivity';
import { QuickActions } from '@/components/QuickActions';
import { 
  Users, 
  Store, 
  DollarSign, 
  TrendingUp,
  ShoppingBag,
  Star,
  AlertCircle,
  CheckCircle
} from 'lucide-react';


export const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Users',
      value: '12,549',
      change: '+12%',
      changeType: 'increase' as const,
      icon: Users,
      color: 'orange'
    },
    {
      title: 'Active Vendors',
      value: '1,247',
      change: '+8%',
      changeType: 'increase' as const,
      icon: Store,
      color: 'orange'
    },
    {
      title: 'Total Revenue',
      value: '$847,230',
      change: '+15%',
      changeType: 'increase' as const,
      icon: DollarSign,
      color: 'orange'
    },
    {
      title: 'Transactions',
      value: '45,672',
      change: '-3%',
      changeType: 'decrease' as const,
      icon: TrendingUp,
      color: 'orange'
    }
  ];


  const recentActivities = [
    {
      id: 1,
      type: 'user',
      message: 'New user registration: john.doe@email.com',
      time: '2 minutes ago',
      icon: Users,
      color: 'orange'
    },
    {
      id: 2,
      type: 'vendor',
      message: 'Vendor "Green Grocers" submitted verification documents',
      time: '15 minutes ago',
      icon: Store,
      color: 'orange'
    },
    {
      id: 3,
      type: 'transaction',
      message: 'High-value transaction completed: $2,450',
      time: '32 minutes ago',
      icon: DollarSign,
      color: 'orange'
    },
    {
      id: 4,
      type: 'alert',
      message: 'System maintenance scheduled for tonight',
      time: '1 hour ago',
      icon: AlertCircle,
      color: 'orange'
    }
  ];


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with Bizzatom today.</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg flex items-center space-x-2">
            <CheckCircle size={16} />
            <span className="text-sm font-medium">All Systems Operational</span>
          </div>
        </div>
      </div>


      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>


      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Chart />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>


      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentActivity activities={recentActivities} />
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Server Status</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm text-orange-600 font-medium">Online</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Database</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm text-orange-600 font-medium">Connected</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Payment Gateway</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-sm text-amber-600 font-medium">Maintenance</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">API Response</span>
              <span className="text-sm text-gray-900 font-medium">142ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
