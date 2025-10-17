import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

interface EditLoyaltySettingModalProps {
  isOpen: boolean;
  setting: {
    id?: string;
    setting_key: string;
    setting_value: string;
    description: string;
  } | null;
  onClose: () => void;
  onSave: (id: string, value: string) => Promise<void>;
}

export const EditLoyaltySettingModal: React.FC<EditLoyaltySettingModalProps> = ({
  isOpen,
  setting,
  onClose,
  onSave,
}) => {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (setting) {
      setValue(setting.setting_value);
      setError('');
    }
  }, [setting]);

  const formatKeyLabel = (key: string): string => {
    return key
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!value || parseFloat(value) < 0) {
      setError('Please enter a valid positive number');
      return;
    }

    if (!setting?.id) {
      setError('Setting ID is missing');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await onSave(setting.id, value);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update setting');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !setting) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Edit Setting</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Setting Key (Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Setting Name
            </label>
            <input
              type="text"
              value={formatKeyLabel(setting.setting_key)}
              disabled
              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1">{setting.setting_key}</p>
          </div>

          {/* Description (Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={setting.description}
              disabled
              rows={2}
              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 cursor-not-allowed resize-none"
            />
          </div>

          {/* Value (Editable) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Value <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              step="0.01"
              min="0"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter value"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end space-x-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
          >
            <Save size={16} />
            <span>{loading ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
