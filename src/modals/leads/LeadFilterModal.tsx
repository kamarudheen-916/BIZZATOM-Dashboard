import React, { useState } from 'react';
import { X, Search } from 'lucide-react';

interface Filters {
  status?: string;
  city?: string;
  district?: string;
}

interface Props {
  onClose: () => void;
  onApply: (filters: Filters) => void;
}

const statusOptions = [
  { value: 'new', label: 'New' },
  { value: 'assigned', label: 'Assigned' },
  { value: 'called', label: 'Called' },
  { value: 'interested', label: 'Interested' },
  { value: 'not_interested', label: 'Not Interested' },
  { value: 'callback_requested', label: 'Callback Requested' },
  { value: 'converted', label: 'Converted' },
  { value: 'closed', label: 'Closed' },
];

const commonCities = [
  'Malappuram',
  'Kannur',
  'Kozhikode',
  'Thrissur',
  'Ernakulam',
  'Kottayam',
  'Pathanamthitta',
  'Thiruvananthapuram',
  'Alappuzha',
  'Idukki',
];

const commonDistricts = [
  'Malappuram',
  'Kannur',
  'Kozhikode',
  'Thrissur',
  'Ernakulam',
  'Kottayam',
  'Pathanamthitta',
  'Thiruvananthapuram',
  'Alappuzha',
  'Idukki',
  'Kasaragod',
  'Wayanad',
];

export const LeadFilterModal: React.FC<Props> = ({ onClose, onApply }) => {
  const [filters, setFilters] = useState<Filters>({
    status: '',
    city: '',
    district: '',
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      status: '',
      city: '',
      district: '',
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Filter Leads</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Status Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700">Status</label>
            <select
              value={filters.status || ''}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Statuses</option>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* City Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700">City</label>
            <select
              value={filters.city || ''}
              onChange={(e) => setFilters({ ...filters, city: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Cities</option>
              {commonCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* District Filter */}
          <div>
            <label className="text-sm font-medium text-gray-700">District</label>
            <select
              value={filters.district || ''}
              onChange={(e) => setFilters({ ...filters, district: e.target.value })}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Districts</option>
              {commonDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
          </div>

          {/* Active Filters Summary */}
          {(filters.status || filters.city || filters.district) && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-700 font-medium">Active Filters:</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {filters.status && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    Status: {statusOptions.find((s) => s.value === filters.status)?.label}
                    <button
                      onClick={() => setFilters({ ...filters, status: '' })}
                      className="ml-1 hover:text-blue-900"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.city && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    City: {filters.city}
                    <button
                      onClick={() => setFilters({ ...filters, city: '' })}
                      className="ml-1 hover:text-blue-900"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.district && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    District: {filters.district}
                    <button
                      onClick={() => setFilters({ ...filters, district: '' })}
                      className="ml-1 hover:text-blue-900"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
          >
            Reset
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};
