import React, { useState } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';
import type { VendorDetails } from '@/types/vendor.types';

interface VendorActivationModalProps {
  isOpen: boolean;
  vendor: VendorDetails | null;
  onClose: () => void;
  onSubmit: (vendor: VendorDetails, approved: boolean) => Promise<void>;
}

export const VendorActivationModal: React.FC<VendorActivationModalProps> = ({
  isOpen,
  vendor,
  onClose,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);

  const handleAction = async (approved: boolean) => {
    if (!vendor) return;

    setAction(approved ? 'approve' : 'reject');
    setLoading(true);

    try {
      await onSubmit(vendor, approved);
      onClose();
    } catch (error) {
      console.error('Failed to process vendor activation:', error);
    } finally {
      setLoading(false);
      setAction(null);
    }
  };

  if (!isOpen || !vendor) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Vendor Activation</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Vendor Info */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-orange-100 flex items-center justify-center">
                {vendor.vendorProfile?.logo_url ? (
                  <img
                    src={vendor.vendorProfile.logo_url}
                    alt="Logo"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-bold text-orange-600">
                    {vendor.first_name?.charAt(0) || 'V'}
                  </span>
                )}
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900">
                  {vendor.first_name} {vendor.last_name}
                </p>
                <p className="text-sm text-gray-600">{vendor.vendorProfile?.business_name || 'No business name'}</p>
                <p className="text-sm text-gray-600">{vendor.email || vendor.phone_number}</p>
              </div>
            </div>
          </div>

          {/* Vendor Details */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Vendor Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Phone</p>
                <p className="font-medium">{vendor.country_code} {vendor.phone_number}</p>
              </div>
              <div>
                <p className="text-gray-600">Category</p>
                <p className="font-medium">{vendor.category?.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-600">Location</p>
                <p className="font-medium">{vendor.city}, {vendor.state}</p>
              </div>
              <div>
                <p className="text-gray-600">Discount</p>
                <p className="font-medium">{vendor.vendorProfile?.discount_percentage || 0}%</p>
              </div>
              <div>
                <p className="text-gray-600">GST Number</p>
                <p className="font-medium">{vendor.vendorProfile?.gst_number || 'N/A'}</p>
              </div>
              <div>
                <p className="text-gray-600">Registered On</p>
                <p className="font-medium">{new Date(vendor.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Action Prompt */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800 font-medium">
              ⚠️ This action will change the vendor's status. Please review all details carefully before proceeding.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={() => handleAction(false)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            <XCircle size={18} />
            {loading && action === 'reject' ? 'Rejecting...' : 'Reject'}
          </button>
          <button
            onClick={() => handleAction(true)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            <CheckCircle size={18} />
            {loading && action === 'approve' ? 'Approving...' : 'Approve & Activate'}
          </button>
        </div>
      </div>
    </div>
  );
};
