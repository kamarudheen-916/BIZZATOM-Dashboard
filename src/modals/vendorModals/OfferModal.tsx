import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Offer, CreateOfferPayload, UpdateOfferPayload } from '@/types/offer.types';
import { OfferType } from '@/types/enums';
import { convertUTCtoLocalInput, convertISTtoUTC } from '@/utils/dateUtils';

interface OfferModalProps {
  isOpen: boolean;
  offer?: Offer | null;
  vendorId?: string;
  onClose: () => void;
  onSubmit: (data: CreateOfferPayload | UpdateOfferPayload) => Promise<void>;
}

export const OfferModal: React.FC<OfferModalProps> = ({ isOpen, offer, vendorId, onClose, onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<CreateOfferPayload>>({
    offer_type: OfferType.PERCENTAGE,
    is_paid_offer: false,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    if (offer) {
      setFormData({
        title: offer.title,
        description: offer.description || '',
        offer_type: offer.offer_type,
        discount_value: parseFloat(offer.discount_value || '0'),
        promotion_cost: parseFloat(offer.promotion_cost || '0'),
        valid_from: convertUTCtoLocalInput(offer.valid_from),
        valid_until: convertUTCtoLocalInput(offer.valid_until),
        is_paid_offer: offer.is_paid_offer,
      });
    } else {
      setFormData({
        offer_type: OfferType.PERCENTAGE,
        is_paid_offer: false,
        vendor_id: vendorId,
      });
    }
  }, [offer, vendorId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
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
        // Convert IST datetime-local to UTC ISO string
        valid_from: formData.valid_from ? convertISTtoUTC(formData.valid_from as string) : undefined,
        valid_until: formData.valid_until ? convertISTtoUTC(formData.valid_until as string) : undefined,
        image: imageFile || undefined,
      };

      await onSubmit(payload);
      onClose();
    } catch (error) {
      console.error('Failed to save offer:', error);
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
          <h2 className="text-xl font-bold text-gray-900">{offer ? 'Edit Offer' : 'Create New Offer'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6">
          <div className="space-y-4">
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description || ''}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Offer Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="offer_type"
                  value={formData.offer_type || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value={OfferType.PERCENTAGE}>Percentage</option>
                  <option value={OfferType.FIXED_AMOUNT}>Fixed Amount</option>
                  <option value={OfferType.BUY_X_GET_Y}>Buy X Get Y</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Discount Value <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="discount_value"
                  value={formData.discount_value || 0}
                  onChange={handleNumberChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Promotion Cost <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="promotion_cost"
                value={formData.promotion_cost || 0}
                onChange={handleNumberChange}
                required
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Valid From</label>
                <input
                  type="datetime-local"
                  name="valid_from"
                  value={formData.valid_from || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Valid Until</label>
                <input
                  type="datetime-local"
                  name="valid_until"
                  value={formData.valid_until || ''}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Offer Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="is_paid_offer"
                checked={formData.is_paid_offer || false}
                onChange={handleChange}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-700">This is a paid offer</label>
            </div>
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
            {loading ? 'Saving...' : offer ? 'Update Offer' : 'Create Offer'}
          </button>
        </div>
      </div>
    </div>
  );
};
