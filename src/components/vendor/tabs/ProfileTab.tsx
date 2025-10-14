import React, { useState } from 'react';
import { Edit2 } from 'lucide-react';
import type { VendorDetails } from '@/types/vendor.types';
import { EditVendorModal } from '@/modals/vendorModals/EditVendorModal';
import { vendorService } from '@/api/vendor.service';

interface ProfileTabProps {
  vendor: VendorDetails;
  onUpdate: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ vendor, onUpdate }) => {
  const [showEditModal, setShowEditModal] = useState(false);

  const handleUpdate = async (id: string, data: any) => {
    await vendorService.updateVendor(id, data);
    onUpdate();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
        <button
          onClick={() => setShowEditModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Edit2 size={18} />
          Edit Profile
        </button>
      </div>

      {/* Personal Information */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Personal Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">First Name</p>
            <p className="font-medium text-gray-900">{vendor.first_name || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Last Name</p>
            <p className="font-medium text-gray-900">{vendor.last_name || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Email</p>
            <p className="font-medium text-gray-900">{vendor.email || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Phone</p>
            <p className="font-medium text-gray-900">{vendor.country_code} {vendor.phone_number}</p>
          </div>
        </div>
      </div>

      {/* Business Information */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Business Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Business Name</p>
            <p className="font-medium text-gray-900">{vendor?.business_name || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Business Label</p>
            <p className="font-medium text-gray-900">{vendor?.business_label || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Category</p>
            <p className="font-medium text-gray-900">{vendor.category?.name || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">GST Number</p>
            <p className="font-medium text-gray-900">{vendor?.gst_number || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Discount Percentage</p>
            <p className="font-medium text-gray-900">{vendor?.discount_percentage || 0}%</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Rating</p>
            <p className="font-medium text-gray-900">{vendor?.rating || '0.00'} / 5.0</p>
          </div>
        </div>
      </div>

      {/* Location Information */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Location Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Country</p>
            <p className="font-medium text-gray-900">{vendor.country || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">State</p>
            <p className="font-medium text-gray-900">{vendor.state || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">District</p>
            <p className="font-medium text-gray-900">{vendor.district || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">City</p>
            <p className="font-medium text-gray-900">{vendor.city || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Pincode</p>
            <p className="font-medium text-gray-900">{vendor.pincode || 'Not provided'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Digipin</p>
            <p className="font-medium text-gray-900">{vendor.digipin || 'Not provided'}</p>
          </div>
        </div>
      </div>

      {/* Coordinates */}
      {(vendor.latitude || vendor.longitude) && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Coordinates</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Latitude</p>
              <p className="font-medium text-gray-900">{vendor.latitude || 'Not provided'}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Longitude</p>
              <p className="font-medium text-gray-900">{vendor.longitude || 'Not provided'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Account Information */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Account Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Status</p>
            <p className="font-medium text-gray-900 capitalize">{vendor.status}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Role</p>
            <p className="font-medium text-gray-900 capitalize">{vendor.role}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Referral Code</p>
            <p className="font-medium text-gray-900">{vendor.referral_code || 'Not generated'}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 mb-1">Last Login</p>
            <p className="font-medium text-gray-900">
              {vendor.last_login ? new Date(vendor.last_login).toLocaleString() : 'Never'}
            </p>
          </div>
        </div>
      </div>

      {/* Approval Information */}
      {vendor.vendorProfile?.approval_date && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Approval Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Approval Date</p>
              <p className="font-medium text-gray-900">
                {new Date(vendor.vendorProfile.approval_date).toLocaleDateString()}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Approved By</p>
              <p className="font-medium text-gray-900">{vendor.vendorProfile.approved_by || 'N/A'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      <EditVendorModal
        isOpen={showEditModal}
        vendor={vendor}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleUpdate}
      />
    </div>
  );
};
