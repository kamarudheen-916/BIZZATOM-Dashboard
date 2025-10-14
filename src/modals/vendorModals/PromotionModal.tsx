import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Promotion, CreatePromotionPayload, UpdatePromotionPayload } from '@/types/promotion.types';
import { AudienceType } from '@/types/enums';

interface PromotionModalProps {
  isOpen: boolean;
  promotion?: Promotion | null;
  vendorId?: string;
  onClose: () => void;
  onSubmit: (data: CreatePromotionPayload | UpdatePromotionPayload) => Promise<void>;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({
  isOpen,
  promotion,
  vendorId,
  onClose,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<CreatePromotionPayload>>({
    target_audience: AudienceType.USERS,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    if (promotion) {
      setFormData({
        title: promotion.title || '',
        total_amount: parseFloat(promotion.total_amount || '0'),
        target_audience: promotion.target_audience,
        valid_from: promotion.valid_from || '',
        valid_until: promotion.valid_until || '',
        deep_link: promotion.deep_link || '',
      });
    } else {
      setFormData({
        target_audience: AudienceType.USERS,
        vendor_id: vendorId,
      });
    }
  }, [promotion, vendorId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value ? parseFloat(value) : 0 }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload: any = {
        ...formData,
        image: imageFile || undefined,
      };

      await onSubmit(payload);
      onClose();
    } catch (error) {
      console.error('Failed to save promotion:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {promotion ? 'Edit Promotion' : 'Create New Promotion'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6">
          <div className="space-y-4">
            {/* Info Banner */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <p className="text-sm text-purple-800">
                💡 Promotions are always paid and provide premium visibility for your business.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title || ''}
                onChange={handleChange}
                required
                placeholder="Enter promotion title"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Amount (₹) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="total_amount"
                value={formData.total_amount || 0}
                onChange={handleNumberChange}
                required
                min="0"
                step="0.01"
                placeholder="0.00"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                This is the cost you'll pay for this promotion
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Target Audience <span className="text-red-500">*</span>
              </label>
              <select
                name="target_audience"
                value={formData.target_audience || ''}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value={AudienceType.ALL}>All Users</option>
                <option value={AudienceType.USERS}>Regular Users Only</option>
                <option value={AudienceType.VENDORS}>Vendors Only</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valid From <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  name="valid_from"
                  value={formData.valid_from || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valid Until <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  name="valid_until"
                  value={formData.valid_until || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Deep Link (Optional)</label>
              <input
                type="url"
                name="deep_link"
                value={formData.deep_link || ''}
                onChange={handleChange}
                placeholder="https://example.com/promotion"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Users will be redirected to this URL when they click the promotion
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Promotion Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Recommended size: 1200x628px
              </p>
            </div>

            {promotion && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Current Stats:</p>
                <p className="text-sm text-gray-900">
                  Click Count: <span className="font-semibold">{promotion.click_count}</span>
                </p>
                <p className="text-sm text-gray-900">
                  Status: <span className="font-semibold capitalize">{promotion.status}</span>
                </p>
              </div>
            )}
          </div>
        </form>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : promotion ? 'Update Promotion' : 'Create Promotion'}
          </button>
        </div>
      </div>
    </div>
  );
};
