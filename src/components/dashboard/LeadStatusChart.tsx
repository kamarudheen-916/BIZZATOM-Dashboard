import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface StatusData {
  status: string;
  count: number;
  percentage: number;
}

interface Props {
  data: StatusData[];
}

// ✅ Status color mapping
const STATUS_COLORS: Record<string, string> = {
  Accepted: '#10b981', // green
  Rejected: '#ef4444', // red
  Pending: '#f59e0b', // yellow/orange
  Trail: '#3b82f6', // blue
  Unknown: '#6b7280', // gray
};

export const LeadStatusChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Lead Status Distribution</h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          No lead data available
        </div>
      </div>
    );
  }

  // ✅ Format data for Recharts
  const chartData = data.map((item) => ({
    name: item.status,
    value: item.count,
    percentage: item.percentage,
  }));

  // ✅ Custom label renderer
  const renderLabel = (entry: any) => {
    return `${entry.name}: ${entry.percentage}%`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Lead Status Distribution
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderLabel}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={STATUS_COLORS[entry.name] || STATUS_COLORS.Unknown}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number, name: string, props: any) => [
              `${value} leads (${props.payload.percentage}%)`,
              name,
            ]}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value, entry: any) => `${value}: ${entry.payload.value}`}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* ✅ Summary Stats */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {data.map((item) => (
          <div
            key={item.status}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: STATUS_COLORS[item.status] || STATUS_COLORS.Unknown }}
              />
              <span className="text-sm text-gray-700">{item.status}</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
