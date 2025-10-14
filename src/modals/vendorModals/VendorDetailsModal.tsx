import React from 'react';
import { X, Mail, Phone, MapPin, Calendar, Star, Store } from 'lucide-react';
import type { VendorDetails } from '@/types/vendor.types';

interface VendorDetailsModalProps {
  isOpen: boolean;
  vendor: VendorDetails | null;
  onClose: () => void;
}

export const VendorDetailsModal: React.FC<VendorDetailsModalProps> = ({ isOpen, vendor, onClose }) => {
  if (!isOpen || !vendor) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Vendor Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Header Section */}
            <div className="flex items-start gap-4">
              <div className="h-20 w-20 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                {vendor.vendorProfile?.logo_url ? (
                  <img
                    src={vendor.vendorProfile.logo_url}
                    alt="Logo"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <Store size={40} className="text-orange-600" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900">
                  {vendor.vendorProfile?.business_name || `${vendor.first_name} ${vendor.last_name}`}
                </h3>
                <p className="text-gray-600 mt-1">{vendor.vendorProfile?.business_label || ''}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-500" />
                    {vendor.vendorProfile?.rating || '0.00'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Store size={16} />
                    {vendor.category?.name || 'N/A'}
                  </span>
                </div>
              </div>
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                vendor.status === 'active' ? 'bg-green-100 text-green-800' :
                vendor.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {vendor.status}
              </span>
            </div>

            {/* Description */}
            {vendor.vendorProfile?.description && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">About</h4>
                <p className="text-gray-600 text-sm">{vendor.vendorProfile.description}</p>
              </div>
            )}

            {/* Contact Information */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Phone className="text-gray-400" size={18} />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm font-medium">{vendor.country_code} {vendor.phone_number}</p>
                  </div>
                </div>
                {vendor.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="text-gray-400" size={18} />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="text-sm font-medium">{vendor.email}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <MapPin className="text-gray-400" size={18} />
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-medium">
                      {vendor.city}, {vendor.state}, {vendor.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="text-gray-400" size={18} />
                  <div>
                    <p className="text-xs text-gray-500">Joined</p>
                    <p className="text-sm font-medium">{new Date(vendor.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Details */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Business Details</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Discount</p>
                  <p className="text-lg font-bold text-orange-600">
                    {vendor.vendorProfile?.discount_percentage || 0}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Wallet Balance</p>
                  <p className="text-lg font-bold text-purple-600">
                    {vendor.wallet?.current_balance || 0}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Earned</p>
                  <p className="text-lg font-bold text-green-600">
                    {vendor.wallet?.total_earned || 0}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Redeemed</p>
                  <p className="text-lg font-bold text-blue-600">
                    {vendor.wallet?.total_redeemed || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Amenities</h4>
              <div className="flex flex-wrap gap-2">
                {vendor.vendorProfile?.is_wifi_available && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    WiFi Available
                  </span>
                )}
                {vendor.vendorProfile?.is_parking_available && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    Parking Available
                  </span>
                )}
                {vendor.vendorProfile?.is_home_delivery_available && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                    Home Delivery
                  </span>
                )}
                {vendor.vendorProfile?.is_washroom_available && (
                  <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                    Washroom Available
                  </span>
                )}
                {vendor.vendorProfile?.is_ev_charging_available && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                    EV Charging
                  </span>
                )}
              </div>
            </div>

            {/* Additional Info */}
            {(vendor.vendorProfile?.gst_number || vendor.vendorProfile?.address) && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Additional Information</h4>
                <div className="space-y-2 text-sm">
                  {vendor.vendorProfile.gst_number && (
                    <div>
                      <span className="text-gray-500">GST Number:</span>
                      <span className="ml-2 font-medium">{vendor.vendorProfile.gst_number}</span>
                    </div>
                  )}
                  {vendor.vendorProfile.address && (
                    <div>
                      <span className="text-gray-500">Address:</span>
                      <span className="ml-2 font-medium">{vendor.vendorProfile.address}</span>
                    </div>
                  )}
                  {vendor.vendorProfile.landmark && (
                    <div>
                      <span className="text-gray-500">Landmark:</span>
                      <span className="ml-2 font-medium">{vendor.vendorProfile.landmark}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
