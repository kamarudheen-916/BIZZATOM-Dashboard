import React from 'react';
import { useCategories } from '@/hooks/useCategories';

interface CategorySelectProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}

export const CategorySelect: React.FC<CategorySelectProps> = ({
  value,
  onChange,
  required = false,
  error,
}) => {
  const { categories, loading } = useCategories(false);
  console.log('value : ', value);
  // Filter only active categories
  const activeCategories = categories.filter(c => c.is_active && !c.deleted_at);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Category {required && <span className="text-red-500">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={loading}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        <option value="">
          {loading ? 'Loading categories...' : 'Select a category'}
        </option>
        {activeCategories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.icon_url} {category.name}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
};
