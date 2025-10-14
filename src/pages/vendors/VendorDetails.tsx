import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Store, MapPin, Phone, Mail, Globe, Star, Calendar } from 'lucide-react';
import { useVendorDetails } from '@/hooks/useVendorDetails';
import { UserStatus } from '@/types/enums';

// Tab components (we'll create these next)
import { OverviewTab } from '@/components/vendor/tabs/OverviewTab';
import { ProfileTab } from '@/components/vendor/tabs/ProfileTab';
import { WalletTab } from '@/components/vendor/tabs/WalletTab';
import { OffersTab } from '@/components/vendor/tabs/OffersTab';
import { PromotionsTab } from '@/components/vendor/tabs/PromotionsTab';
import { PaymentMethodsTab } from '@/components/vendor/tabs/PaymentMethodsTab';
import { ShopImagesTab } from '@/components/vendor/tabs/ShopImagesTab';
import { BusinessHoursTab } from '@/components/vendor/tabs/BusinessHoursTab';
// import { FavoriteUsersTab } from '@/components/vendor/tabs/FavoriteUsersTab';

type TabKey = 'overview' | 'profile' | 'wallet' | 'offers' | 'promotions' | 'payment-methods' | 'shop-images' | 'business-hours' | 'favorite-users';

export const VendorDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  const { vendor, loading, error, refetch } = useVendorDetails(id || null);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-red-600 text-lg">{error || 'Vendor not found'}</p>
        <button
          onClick={() => navigate('/vendors')}
          className="mt-4 text-orange-600 hover:underline"
        >
          Back to Vendors
        </button>
      </div>
    );
  }

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'profile', label: 'Profile Details' },
    { key: 'wallet', label: 'Wallet & Coins' },
    { key: 'offers', label: 'Offers' },
    { key: 'promotions', label: 'Promotions' },
    { key: 'payment-methods', label: 'Payment Methods' },
    { key: 'shop-images', label: 'Shop Images' },
    { key: 'business-hours', label: 'Business Hours' },
    // { key: 'favorite-users', label: 'Favorite Users' },
  ];

  const getStatusBadgeClass = (status: UserStatus) => {
    switch (status) {
      case UserStatus.ACTIVE:
        return 'bg-green-100 text-green-800';
      case UserStatus.PENDING:
        return 'bg-yellow-100 text-yellow-800';
      case UserStatus.BLOCKED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/vendors')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 rounded-full bg-orange-100 flex items-center justify-center">
              {vendor.vendorProfile?.logo_url ? (
                <img
                  src={vendor.vendorProfile.logo_url}
                  alt="Logo"
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <Store size={32} className="text-orange-600" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {vendor?.business_name || `${vendor.first_name} ${vendor.last_name}`}
              </h1>
              <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                {vendor.email && (
                  <span className="flex items-center gap-1">
                    <Mail size={16} />
                    {vendor.email}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Phone size={16} />
                  {vendor.country_code} {vendor.phone_number}
                </span>
                {vendor.city && (
                  <span className="flex items-center gap-1">
                    <MapPin size={16} />
                    {vendor.city}, {vendor.state}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadgeClass(vendor.status)}`}>
          {vendor.status}
        </span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Rating</p>
              <p className="text-2xl font-bold text-gray-900">
                {vendor.vendorProfile?.rating || '0.00'}
              </p>
            </div>
            <Star className="text-yellow-500" size={32} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Discount</p>
              <p className="text-2xl font-bold text-gray-900">
                {vendor.vendorProfile?.discount_percentage || 0}%
              </p>
            </div>
            <Store className="text-orange-500" size={32} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Wallet Balance</p>
              <p className="text-2xl font-bold text-gray-900">
                {vendor.wallet?.current_balance || 0}
              </p>
            </div>
            <Calendar className="text-purple-500" size={32} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Joined</p>
              <p className="text-sm font-medium text-gray-900">
                {new Date(vendor.created_at).toLocaleDateString()}
              </p>
            </div>
            <Calendar className="text-blue-500" size={32} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.key
                    ? 'border-b-2 border-orange-600 text-orange-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && <OverviewTab vendor={vendor} />}
          {activeTab === 'profile' && <ProfileTab vendor={vendor} onUpdate={refetch} />}
          {activeTab === 'wallet' && <WalletTab vendorId={vendor.id} vendorName={`${vendor.first_name} ${vendor.last_name}`} />}
          {activeTab === 'offers' && <OffersTab vendorId={vendor.id} />}
          {activeTab === 'promotions' && <PromotionsTab vendorId={vendor.id} />}
          {activeTab === 'payment-methods' && <PaymentMethodsTab vendorId={vendor.id} />}
          {activeTab === 'shop-images' && <ShopImagesTab vendorId={vendor.id} />}
          {activeTab === 'business-hours' && <BusinessHoursTab currentHours={vendor.business_hours} vendorId={vendor.id} onUpdate={refetch} />}
          {/* {activeTab === 'favorite-users' && <FavoriteUsersTab vendorId={vendor.id} />} */}
        </div>
      </div>
    </div>
  );
};
