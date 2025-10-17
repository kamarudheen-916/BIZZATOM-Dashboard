// src/pages/loyalty/LoyaltySettings.tsx
import React, { useState, useEffect } from 'react';
import { Edit } from 'lucide-react';
import { http } from '@/api/client';
import { EditLoyaltySettingModal } from '@/modals/loyaltySettingModal/EditLoyaltySettingModal';
import { CanAccess } from '@/components/CanAccess'; // ✅ Import permission component
import { toast } from 'react-hot-toast';

// Type for the settings data from API
interface LoyaltySetting {
  id: string;
  setting_key: string;
  setting_value: string;
  description: string;
}

export const LoyaltySettings: React.FC = () => {
  const [settingsData, setSettingsData] = useState<LoyaltySetting[]>([]);
  const [loading, setLoading] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedSetting, setSelectedSetting] = useState<LoyaltySetting | null>(null);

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

    const normalizedKey = setting_key.toLowerCase();
    
    return labelMap[normalizedKey] || setting_key.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  // Fetch data from API
  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await http.get("/v1/loyality-settings");
      setSettingsData(res.data);
    } catch (error) {
      console.error('Error fetching loyalty settings:', error);
      toast.error('Failed to fetch settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleEdit = (setting: LoyaltySetting) => {
    setSelectedSetting(setting);
    setShowEditModal(true);
  };

  const handleSave = async (id: string, value: string) => {
    try {
      await http.patch(`/v1/loyality-settings/${id}`, {
        setting_value: parseFloat(value),
      });
      
      toast.success('Setting updated successfully!');
      
      // Refresh the settings
      fetchSettings();
    } catch (error: any) {
      console.error('Error updating setting:', error);
      toast.error(error.response?.data?.message || 'Failed to update setting');
      throw error;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Loyalty Settings Management</h1>
          <p className="text-gray-600 mt-1">Configure reward programs and loyalty benefits</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        <div className="p-6 border-b border-orange-100">
          <h3 className="text-lg font-semibold text-gray-900">Settings Configuration</h3>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading settings...</p>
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
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                        No settings found
                      </td>
                    </tr>
                  ) : (
                    settingsData.map((setting, index) => (
                      <tr key={setting.id} className="hover:bg-orange-50/50 transition-colors">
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
                          <span className="inline-flex px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                            {setting.setting_value}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center">
                            {/* ✅ PERMISSION: Only show edit button if user has edit permission */}
                            <CanAccess permission="loyalty.edit">
                              <button
                                onClick={() => handleEdit(setting)}
                                className="flex items-center space-x-1 px-3 py-1.5 text-orange-600 hover:text-white hover:bg-orange-600 border border-orange-600 rounded-lg transition-all duration-200 text-xs font-medium"
                              >
                                <Edit size={14} />
                                <span>Edit</span>
                              </button>
                            </CanAccess>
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

      {/* Edit Modal - No CanAccess needed since button is already protected */}
      <EditLoyaltySettingModal
        isOpen={showEditModal}
        setting={selectedSetting}
        onClose={() => {
          setShowEditModal(false);
          setSelectedSetting(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
};
