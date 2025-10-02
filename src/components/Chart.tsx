import React from 'react';
import { BarChart3 } from 'lucide-react';

export const Chart: React.FC = () => {
  const data = [
    { month: 'Jan', users: 65, vendors: 28, revenue: 35 },
    { month: 'Feb', users: 59, vendors: 48, revenue: 25 },
    { month: 'Mar', users: 80, vendors: 40, revenue: 55 },
    { month: 'Apr', users: 81, vendors: 19, revenue: 45 },
    { month: 'May', users: 56, vendors: 35, revenue: 65 },
    { month: 'Jun', users: 75, vendors: 27, revenue: 75 }
  ];

  const maxValue = Math.max(...data.flatMap(d => [d.users, d.vendors, d.revenue]));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Growth Analytics</h3>
          <p className="text-gray-600 text-sm">Monthly performance overview</p>
        </div>
        <BarChart3 className="text-gray-400" size={24} />
      </div>

      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={item.month} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-gray-700">{item.month}</span>
              <div className="flex space-x-4">
                <span className="text-blue-600">Users: {item.users}%</span>
                <span className="text-green-600">Vendors: {item.vendors}%</span>
                <span className="text-purple-600">Revenue: {item.revenue}%</span>
              </div>
            </div>
            <div className="flex space-x-1 h-3">
              <div 
                className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-l-full"
                style={{ width: `${(item.users / maxValue) * 100}%` }}
              />
              <div 
                className="bg-gradient-to-r from-green-400 to-green-600"
                style={{ width: `${(item.vendors / maxValue) * 100}%` }}
              />
              <div 
                className="bg-gradient-to-r from-purple-400 to-purple-600 rounded-r-full"
                style={{ width: `${(item.revenue / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>
          <span className="text-gray-600">Users</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-600 rounded-full"></div>
          <span className="text-gray-600">Vendors</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full"></div>
          <span className="text-gray-600">Revenue</span>
        </div>
      </div>
    </div>
  );
};