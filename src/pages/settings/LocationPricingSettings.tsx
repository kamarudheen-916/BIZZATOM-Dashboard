// src/pages/settings/LocationPricingSettings.tsx

import React, { useState, useEffect } from 'react';
import { MapPin, Save, AlertCircle, TrendingUp, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { pricingService } from '@/api/pricing.service';
import type { LocationPricing } from '@/api/pricing.service';

export const LocationPricingSettings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pricing, setPricing] = useState<LocationPricing[]>([]);
  const [editValues, setEditValues] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchPricing();
  }, []);

  const fetchPricing = async () => {
    try {
      setLoading(true);
      const data = await pricingService.getAllLocationPricing();
      setPricing(data);
      
      // Initialize edit values
      const values: Record<string, string> = {};
      data.forEach((item) => {
        values[item.id] = item.coin_cost_per_day;
      });
      setEditValues(values);
    } catch (error: any) {
      console.error('Failed to fetch location pricing:', error);
      toast.error('Failed to fetch location pricing');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      setSaving(true);
      await pricingService.updateLocationPricing(id, {
        coin_cost_per_day: parseFloat(editValues[id]),
      });
      toast.success('Pricing updated successfully');
      fetchPricing();
    } catch (error: any) {
      console.error('Failed to update pricing:', error);
      toast.error(error.response?.data?.message || 'Failed to update pricing');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await pricingService.toggleLocationPricing(id);
      toast.success('Status updated');
      fetchPricing();
    } catch (error: any) {
      console.error('Failed to update status:', error);
      toast.error('Failed to update status');
    }
  };

 // ✅ ALL 9 LEVELS: Icons
const getLevelIcon = (level: string) => {
  const icons: Record<string, string> = {
    COUNTRY: '🌍',
    STATE: '🏛️',
    DISTRICT: '🏙️',
    CITY: '🏘️',
    TALUK: '🏞️',
    PANCHAYAT_MUNICIPALITY: '🏡',
    WARD: '🏘️',
    PLACE: '📍',
    PINCODE: '📮',
  };
  return icons[level] || '📌';
};

// ✅ ALL 9 LEVELS: Labels
const getLevelLabel = (level: string) => {
  const labels: Record<string, string> = {
    COUNTRY: 'Country',
    STATE: 'State',
    DISTRICT: 'District',
    CITY: 'City',
    TALUK: 'Taluk (Sub-District)',
    PANCHAYAT_MUNICIPALITY: 'Panchayat / Municipality',
    WARD: 'Ward',
    PLACE: 'Place (Locality)',
    PINCODE: 'Pincode',
  };
  return labels[level] || level.replace(/_/g, ' ');
};

// ✅ ALL 9 LEVELS: Descriptions
const getFieldDescription = (level: string) => {
  const descriptions: Record<string, string> = {
    COUNTRY: 'Broadest targeting - reaches all users across the country',
    STATE: 'State-level targeting - users in a specific state',
    DISTRICT: 'District-level targeting - users in a specific district',
    CITY: 'City-level targeting - users in a specific city',
    TALUK: 'Sub-district level targeting - users within a specific taluk administrative area',
    PANCHAYAT_MUNICIPALITY: 'Local government area - targets panchayat or municipality level',
    WARD: 'Highly specific - users in a particular ward within a municipality',
    PLACE: 'Neighborhood/locality level - targets users in a specific area or locality',
    PINCODE: 'Most specific postal targeting - users in a specific pincode area',
  };
  return descriptions[level] || '';
};

// ✅ ALL 9 LEVELS: Examples
const getExampleLocation = (level: string) => {
  const examples: Record<string, string> = {
    COUNTRY: 'e.g., India',
    STATE: 'e.g., Karnataka, Tamil Nadu',
    DISTRICT: 'e.g., Bangalore Urban, Chennai',
    CITY: 'e.g., Bangalore, Coimbatore',
    TALUK: 'e.g., Anekal Taluk, Devanahalli Taluk',
    PANCHAYAT_MUNICIPALITY: 'e.g., Yelahanka Panchayat, Hebbal Municipality',
    WARD: 'e.g., Ward 25, Ward 108',
    PLACE: 'e.g., Indiranagar, Koramangala, T Nagar',
    PINCODE: 'e.g., 560001, 600001',
  };
  return examples[level] || '';
};


  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center">
          <MapPin className="text-orange-600" size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Location-Based Pricing</h1>
          <p className="text-gray-600">Configure coin costs based on geographic targeting specificity</p>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-blue-600 flex-shrink-0" size={20} />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">How Location Pricing Works</p>
            <p>
              More specific location targeting costs more coins. Vendors targeting entire states pay less 
              than those targeting specific pincodes. Prices are <strong>per day</strong> of the offer/promotion.
            </p>
            <p className="mt-2 text-xs">
              💡 Location data from user schema: Country → State → District → City → Panchayat/Municipality → Pincode
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pricing.map((item) => (
          <div
            key={item.id}
            className={`bg-white border rounded-lg p-5 transition-all ${
              item.is_active ? 'border-gray-200' : 'border-gray-300 opacity-60'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{getLevelIcon(item.granularity_level)}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {getLevelLabel(item.granularity_level)}
                  </h3>
                  <span className="text-xs text-gray-500">Level {item.display_order}</span>
                </div>
              </div>
              <button
                onClick={() => handleToggle(item.id)}
                className={`px-2 py-1 text-xs rounded-full font-medium ${
                  item.is_active
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {item.is_active ? 'Active' : 'Inactive'}
              </button>
            </div>

            {/* ✅ ADDED: Field Description */}
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">
                {getFieldDescription(item.granularity_level)}
              </p>
              <p className="text-xs text-orange-600 mt-1">
                {getExampleLocation(item.granularity_level)}
              </p>
            </div>

            {/* Price Input */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Cost per Day (coins)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editValues[item.id] || ''}
                    onChange={(e) =>
                      setEditValues({ ...editValues, [item.id]: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    disabled={!item.is_active}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <span className="text-gray-400 text-sm">coins</span>
                  </div>
                </div>
              </div>

              {/* Example */}
              <div className="bg-orange-50 rounded p-2 text-xs text-gray-700">
                <div className="flex items-center gap-1 mb-1">
                  <TrendingUp size={12} className="text-orange-600" />
                  <span className="font-medium">Pricing Examples:</span>
                </div>
                <div className="space-y-0.5">
                  <p>• 7-day offer = {(parseFloat(editValues[item.id] || '0') * 7).toFixed(0)} coins</p>
                  <p>• 30-day offer = {(parseFloat(editValues[item.id] || '0') * 30).toFixed(0)} coins</p>
                </div>
              </div>

              {/* Save Button */}
              <button
                onClick={() => handleUpdate(item.id)}
                disabled={saving || !item.is_active || editValues[item.id] === item.coin_cost_per_day}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
              >
                <Save size={16} />
                {saving ? 'Saving...' : 'Update'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ ADDED: Location Hierarchy Info */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="text-orange-600 flex-shrink-0" size={20} />
          <div className="text-sm">
            <h4 className="font-semibold text-orange-900 mb-2">User Location Data Hierarchy</h4>
            <div className="text-orange-800 space-y-1">
              <p>📍 Your platform collects location at these levels:</p>
              <div className="ml-4 space-y-0.5 text-xs">
                <p>1. <strong>Country</strong> - Top-level geographic targeting</p>
                <p>2. <strong>State</strong> - State/province level</p>
                <p>3. <strong>District</strong> - District within state</p>
                <p>4. <strong>City</strong> - City/town level</p>
                <p>5. <strong>Taluk</strong> - Sub-district (not used in pricing)</p>
                <p>6. <strong>Panchayat/Municipality</strong> - Local government area</p>
                <p>7. <strong>Ward</strong> - Administrative division (not used in pricing)</p>
                <p>8. <strong>Place</strong> - Locality/area name (not used in pricing)</p>
                <p>9. <strong>Pincode</strong> - Most specific postal code</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Comparison Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Pricing Comparison Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Granularity Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Matches User Field
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  1 Day
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  7 Days
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  30 Days
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pricing.map((item) => {
                const perDay = parseFloat(item.coin_cost_per_day);
                const userField = {
                  COUNTRY: 'country',
                  STATE: 'state',
                  DISTRICT: 'district',
                  CITY: 'city',
                  PANCHAYAT_MUNICIPALITY: 'panchayat_or_municipality',
                  PINCODE: 'pincode',
                }[item.granularity_level] || '-';

                return (
                  <tr key={item.id} className={!item.is_active ? 'opacity-50' : ''}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {getLevelIcon(item.granularity_level)} {getLevelLabel(item.granularity_level)}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-gray-600">
                      users.{userField}
                    </td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">
                      {perDay.toFixed(0)} coins
                    </td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">
                      {(perDay * 7).toFixed(0)} coins
                    </td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900">
                      {(perDay * 30).toFixed(0)} coins
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          item.is_active
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {item.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
