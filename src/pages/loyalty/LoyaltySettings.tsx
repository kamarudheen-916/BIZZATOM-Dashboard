import React, { useState, useEffect } from 'react';
import { Settings, Edit } from 'lucide-react';
import { http } from '@/api/client';

// Type for the settings data from API
interface LoyaltySetting {
  setting_key: string;
  setting_value: string;
  description: string;
}

export const LoyaltySettings: React.FC = () => {
  const [settingsData, setSettingsData] = useState<LoyaltySetting[]>([]);
  const [loading, setLoading] = useState(false);

  // Function to convert enum keys to readable labels
const formatKeyLabel = (setting_key: string): string => {
  const labelMap: Record<string, string> = {
    'signup_bonus_points': 'Signup Bonus Points',
    'referred_bonus_points': 'Referred Bonus Points',
    'referrer_bonus_points': 'Referrer Bonus Points',
    'loyalty_points_per_rupee': 'Loyalty Points per Rupee',
    'points_expiry_days': 'Points Expiry Days',
    'max_coins_allowed': 'Max Coins Allowed',
    'total_discount_percentage': 'Total Discount Percentage',
    'large_business_caution_stage': 'Large Business Caution Stage',
    'large_business_critical_stage': 'Large Business Critical Stage',
    'large_business_frozen_stage': 'Large Business Frozen Stage',
    'small_business_caution_stage': 'Small Business Caution Stage',
    'small_business_critical_stage': 'Small Business Critical Stage',
    'small_business_frozen_stage': 'Small Business Frozen Stage',
  };

  // Convert the incoming key to lowercase for matching
  const normalizedKey = setting_key.toLowerCase();
  
  return labelMap[normalizedKey] || setting_key.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
};


  // Fetch data from API
  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      try {
        // Replace with your actual API endpoint
        const res = await http.get("/v1/loyality-settings");
        console.log('Fetched loyalty settings:', res.data);
        const data = res.data;
        setSettingsData(data);
      } catch (error) {
        console.error('Error fetching loyalty settings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleEdit = (key: string, currentValue: string) => {
    // Add your edit logic here
    console.log('Editing:', key, currentValue);
    // You can open a modal or inline edit functionality
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Loyalty Settings Management</h1>
          <p className="text-gray-600 mt-1">Configure reward programs and loyalty benefits</p>
        </div>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2">
          <Settings size={20} />
          <span>Update Settings</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        <div className="p-6 border-b border-orange-100">
          <h3 className="text-lg font-semibold text-gray-900">Settings Configuration</h3>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="text-orange-600">Loading settings...</div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-orange-50">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700 w-20">S.No</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Key</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Description</th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">Value</th>
                    <th className="text-center px-6 py-4 text-sm font-medium text-gray-700 w-32">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {settingsData.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        No settings found
                      </td>
                    </tr>
                  ) : (
                    settingsData.map((setting, index) => (
                      <tr key={setting.setting_key} className="hover:bg-orange-50/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-900">{index + 1}</td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900 text-sm">
                            {formatKeyLabel(setting.setting_key)}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">{setting.setting_key}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{setting.description}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{setting.setting_value}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center">
                            <button
                              onClick={() => handleEdit(setting.setting_key, setting.setting_value)}
                              className="flex items-center space-x-1 px-3 py-1.5 text-orange-600 hover:text-white hover:bg-orange-600 border border-orange-600 rounded-lg transition-all duration-200 text-xs font-medium"
                            >
                              <Edit size={14} />
                              <span>Edit</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-500">
                Showing {settingsData.length} settings
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
