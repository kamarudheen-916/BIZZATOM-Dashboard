import React from 'react';
import { CheckCircle, XCircle, Clock, RefreshCw } from 'lucide-react';

interface TelecallerPerformance {
  telecallerId: string;
  telecallerName: string;
  totalAssigned: number;
  accepted: number;
  rejected: number;
  pending: number;
  trail: number;
  completionRate: number;
}

interface Props {
  data: TelecallerPerformance[];
}

export const TelecallerPerformanceTable: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Telecaller Performance
        </h3>
        <div className="flex items-center justify-center py-12 text-gray-500">
          No telecaller performance data available
        </div>
      </div>
    );
  }

  // ✅ Sort by completion rate (highest first)
  const sortedData = [...data].sort((a, b) => b.completionRate - a.completionRate);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Telecaller Performance
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Showing performance metrics for all active telecallers
        </p>
      </div>

      {/* ✅ Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rank
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Telecaller
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Assigned
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Accepted
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rejected
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pending
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trail
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Completion Rate
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedData.map((telecaller, index) => (
              <tr
                key={telecaller.telecallerId}
                className="hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center justify-center">
                    {index === 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        🏆 #{index + 1}
                      </span>
                    )}
                    {index > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        #{index + 1}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {telecaller.telecallerName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="text-sm font-semibold text-gray-900">
                    {telecaller.totalAssigned}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-1 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">{telecaller.accepted}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-1 text-red-600">
                    <XCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">{telecaller.rejected}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-1 text-yellow-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">{telecaller.pending}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-1 text-blue-600">
                    <RefreshCw className="w-4 h-4" />
                    <span className="text-sm font-medium">{telecaller.trail}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    {telecaller.completionRate}%
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Mobile Card View */}
      <div className="md:hidden divide-y divide-gray-200">
        {sortedData.map((telecaller, index) => (
          <div key={telecaller.telecallerId} className="p-4 hover:bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                {index === 0 && (
                  <span className="text-lg">🏆</span>
                )}
                <span className="text-sm font-semibold text-gray-900">
                  #{index + 1} {telecaller.telecallerName}
                </span>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {telecaller.completionRate}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-gray-600">Assigned</span>
                <span className="font-semibold text-gray-900">{telecaller.totalAssigned}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                <span className="text-green-700">Accepted</span>
                <span className="font-semibold text-green-900">{telecaller.accepted}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                <span className="text-red-700">Rejected</span>
                <span className="font-semibold text-red-900">{telecaller.rejected}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                <span className="text-yellow-700">Pending</span>
                <span className="font-semibold text-yellow-900">{telecaller.pending}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-blue-50 rounded col-span-2">
                <span className="text-blue-700">Trail</span>
                <span className="font-semibold text-blue-900">{telecaller.trail}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
