import React from 'react';
import { MapPin, Phone, Mail, Calendar, Star, Award, Wifi, Home, Car, Droplet, Zap } from 'lucide-react';
import type { VendorDetails } from '@/types/vendor.types';

interface OverviewTabProps {
  vendor: VendorDetails;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ vendor }) => {
  const profile = vendor.vendorProfile;

  return (
    <div className="space-y-6">
      {/* Business Description */}
      {profile?.description && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
          <p className="text-gray-600 leading-relaxed">{profile.description}</p>
        </div>
      )}

      {/* Key Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Information */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
          
          <div className="flex items-center gap-3 text-gray-700">
            <Phone className="text-orange-600" size={20} />
            <div>
              <p className="text-xs text-gray-500">Phone</p>
              <p className="font-medium">{vendor.country_code} {vendor.phone_number}</p>
            </div>
          </div>

          {vendor.email && (
            <div className="flex items-center gap-3 text-gray-700">
              <Mail className="text-orange-600" size={20} />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-medium">{vendor.email}</p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 text-gray-700">
            <MapPin className="text-orange-600" size={20} />
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="font-medium">
                {vendor.city}, {vendor.district}
              </p>
              <p className="text-sm">{vendor.state}, {vendor.country}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <Calendar className="text-orange-600" size={20} />
            <div>
              <p className="text-xs text-gray-500">Member Since</p>
              <p className="font-medium">{new Date(vendor.created_at).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Business Metrics */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Business Metrics</h3>
          
          <div className="flex items-center gap-3">
            <Star className="text-yellow-500" size={20} />
            <div>
              <p className="text-xs text-gray-500">Rating</p>
              <p className="font-medium text-gray-700">{profile?.rating || '0.00'} / 5.0</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Award className="text-orange-600" size={20} />
            <div>
              <p className="text-xs text-gray-500">Discount Offered</p>
              <p className="font-medium text-gray-700">{profile?.discount_percentage || 0}%</p>
            </div>
          </div>

          {profile?.business_category && (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-orange-600 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">B</span>
              </div>
              <div>
                <p className="text-xs text-gray-500">Business Category</p>
                <p className="font-medium text-gray-700 capitalize">
                  {profile.business_category.replace('_', ' ')}
                </p>
              </div>
            </div>
          )}

          {profile?.gst_number && (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-green-600 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">G</span>
              </div>
              <div>
                <p className="text-xs text-gray-500">GST Number</p>
                <p className="font-medium text-gray-700">{profile.gst_number}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Available Amenities</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className={`flex flex-col items-center p-4 rounded-lg border-2 ${
            profile?.is_wifi_available ? 'border-orange-600 bg-orange-50' : 'border-gray-200 bg-gray-50'
          }`}>
            <Wifi size={24} className={profile?.is_wifi_available ? 'text-orange-600' : 'text-gray-400'} />
            <p className="text-sm font-medium mt-2">WiFi</p>
            <p className="text-xs text-gray-500">{profile?.is_wifi_available ? 'Available' : 'Not Available'}</p>
          </div>

          <div className={`flex flex-col items-center p-4 rounded-lg border-2 ${
            profile?.is_home_delivery_available ? 'border-orange-600 bg-orange-50' : 'border-gray-200 bg-gray-50'
          }`}>
            <Home size={24} className={profile?.is_home_delivery_available ? 'text-orange-600' : 'text-gray-400'} />
            <p className="text-sm font-medium mt-2">Home Delivery</p>
            <p className="text-xs text-gray-500">{profile?.is_home_delivery_available ? 'Available' : 'Not Available'}</p>
          </div>

          <div className={`flex flex-col items-center p-4 rounded-lg border-2 ${
            profile?.is_parking_available ? 'border-orange-600 bg-orange-50' : 'border-gray-200 bg-gray-50'
          }`}>
            <Car size={24} className={profile?.is_parking_available ? 'text-orange-600' : 'text-gray-400'} />
            <p className="text-sm font-medium mt-2">Parking</p>
            <p className="text-xs text-gray-500">{profile?.is_parking_available ? 'Available' : 'Not Available'}</p>
          </div>

          <div className={`flex flex-col items-center p-4 rounded-lg border-2 ${
            profile?.is_washroom_available ? 'border-orange-600 bg-orange-50' : 'border-gray-200 bg-gray-50'
          }`}>
            <Droplet size={24} className={profile?.is_washroom_available ? 'text-orange-600' : 'text-gray-400'} />
            <p className="text-sm font-medium mt-2">Washroom</p>
            <p className="text-xs text-gray-500">{profile?.is_washroom_available ? 'Available' : 'Not Available'}</p>
          </div>

          <div className={`flex flex-col items-center p-4 rounded-lg border-2 ${
            profile?.is_ev_charging_available ? 'border-orange-600 bg-orange-50' : 'border-gray-200 bg-gray-50'
          }`}>
            <Zap size={24} className={profile?.is_ev_charging_available ? 'text-orange-600' : 'text-gray-400'} />
            <p className="text-sm font-medium mt-2">EV Charging</p>
            <p className="text-xs text-gray-500">{profile?.is_ev_charging_available ? 'Available' : 'Not Available'}</p>
          </div>
        </div>
      </div>

      {/* Social Links */}
      {(profile?.facebook_url || profile?.instagram_url || profile?.website_url) && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Social Media & Links</h3>
          <div className="flex flex-wrap gap-3">
            {profile.facebook_url && (
              <a
                href={profile.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <span>Facebook</span>
              </a>
            )}
            {profile.instagram_url && (
              <a
                href={profile.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
              >
                <span>Instagram</span>
              </a>
            )}
            {profile.website_url && (
              <a
                href={profile.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <span>Website</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Address */}
      {(profile?.address || profile?.landmark) && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Address</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            {profile.address && <p className="text-gray-700">{profile.address}</p>}
            {profile.landmark && (
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-medium">Landmark:</span> {profile.landmark}
              </p>
            )}
            <p className="text-sm text-gray-600 mt-2">
              {vendor.city}, {vendor.district}, {vendor.state} - {vendor.pincode}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
