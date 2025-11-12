import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';

interface CategoryData {
  categoryName: string;
  vendorCount: number;
}

interface Props {
  data: CategoryData[];
  title?: string;
}

const COLORS = [
  '#f97316', // orange
  '#06b6d4', // cyan
  '#ec4899', // pink
  '#8b5cf6', // purple
  '#10b981', // emerald
  '#f59e0b', // amber
  '#3b82f6', // blue
  '#6366f1', // indigo
];

export const CategoryDistributionChart: React.FC<Props> = ({
  data,
  title = 'Vendors by Category',
}) => {
  // Prepare data for pie chart
  const pieData = data.slice(0, 8).map((item) => ({
    name: item.categoryName || 'Uncategorized',
    value: item.vendorCount,
  }));

  const totalVendors = pieData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) =>
              `${name}: ${value} (${((value / totalVendors) * 100).toFixed(1)}%)`
            }
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${value} vendors`}
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
