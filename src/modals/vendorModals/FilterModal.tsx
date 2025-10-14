import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';
import type { VendorFilters } from '@/types/vendor.types';
import { UserStatus } from '@/types/enums';

interface FilterModalProps {
  isOpen: boolean;
  currentFilters: VendorFilters;
  onClose: () => void;
  onApply: (filters: VendorFilters) => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({ isOpen, currentFilters, onClose, onApply }) => {
  const { categories } = useCategories();
  const [filters, setFilters] = useState<VendorFilters>(currentFilters);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value || undefined }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value ? parseInt(value, 10) : undefined }));
  };

  const handleMultiSelectChange = (name: string, value: string) => {
    setFilters(prev => {
      const currentValues = (prev[name as keyof VendorFilters] as string[]) || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];

      return { ...prev, [name]: newValues.length > 0 ? newValues : undefined };
    });
  };

  const isSelected = (name: string, value: string): boolean => {
    const values = filters[name as keyof VendorFilters] as string[] | undefined;
    return values ? values.includes(value) : false;
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({});
    onApply({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Filter Vendors</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                name="status"
                value={filters.status || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option value={UserStatus.ACTIVE}>Active</option>
                <option value={UserStatus.PENDING}>Pending</option>
                <option value={UserStatus.BLOCKED}>Blocked</option>
                <option value={UserStatus.FROZEN}>Frozen</option>
                <option value={UserStatus.REJECTED}>Rejected</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Categories (Multiple Selection)</label>
              <div className="space-y-2 border border-gray-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                {categories.map(cat => (
                  <label key={cat.id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isSelected('category', cat.id)}
                      onChange={() => handleMultiSelectChange('category', cat.id)}
                      className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Location Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country (comma-separated)</label>
                <input
                  type="text"
                  name="country"
                  value={Array.isArray(filters.country) ? filters.country.join(',') : filters.country || ''}
                  onChange={(e: any) => {
                    const values = e.target.value.split(',').map((v: string) => v.trim()).filter((v: string) => v);
                    setFilters(prev => ({ ...prev, country: values.length > 0 ? values : undefined }));
                  }}
                  placeholder="e.g., India, USA"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State (comma-separated)</label>
                <input
                  type="text"
                  name="state"
                  value={filters.state?.join(',') || ''}
                  onChange={(e: any) => {
                    const values = e.target.value.split(',').map((v: string) => v.trim()).filter((v: string) => v);
                    setFilters(prev => ({ ...prev, state: values.length > 0 ? values : undefined }));
                  }}
                  placeholder="e.g., Karnataka, Tamil Nadu"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Discount Range */}
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Discount Percentage Range</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min %</label>
                  <input
                    type="number"
                    name="discount_percentage_from"
                    value={filters.discount_percentage_from || ''}
                    onChange={handleNumberChange}
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max %</label>
                  <input
                    type="number"
                    name="discount_percentage_to"
                    value={filters.discount_percentage_to || ''}
                    onChange={handleNumberChange}
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Date Range */}
            <div className="pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Join Date Range</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
                  <input
                    type="date"
                    name="date_from"
                    value={filters.date_from || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
                  <input
                    type="date"
                    name="date_to"
                    value={filters.date_to || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Sort & Include Deleted */}
            <div className="pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
                <select
                  name="sort_order"
                  value={filters.sort_order || 'desc'}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="desc">Newest First</option>
                  <option value="asc">Oldest First</option>
                </select>
              </div>
              <div className="flex items-center pt-6">
                <input
                  type="checkbox"
                  name="includeDeleted"
                  checked={filters.includeDeleted || false}
                  onChange={e => setFilters(prev => ({ ...prev, includeDeleted: e.target.checked }))}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700">Include Deleted Vendors</label>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-between bg-gray-50">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            Reset All
          </button>
          <div className="space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
