// src/components/vendor/tabs/CoinSettingsTab.tsx

import React, { useState, useEffect } from "react";
import {
  Coins,
  Info,
  Save,
  RotateCcw,
  TrendingUp,
  AlertCircle,
  Receipt,
} from "lucide-react";
import toast from "react-hot-toast";
import { coinSettingsService } from "@/api/coin-settings.service";
import type {
  CoinValueData,
  GlobalCoinValue,
} from "@/api/coin-settings.service";

interface CoinSettingsTabProps {
  vendorId: string;
  vendorName: string;
  onUpdate?: () => void;
}

export const CoinSettingsTab: React.FC<CoinSettingsTabProps> = ({
  vendorId,
  vendorName,
  onUpdate,
}) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [coinData, setCoinData] = useState<CoinValueData | null>(null);
  const [globalDefault, setGlobalDefault] = useState<GlobalCoinValue | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    coin_value_per_rupee: "1.00",
    custom_coin_value_enabled: false,
  });

  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    fetchCoinSettings();
  }, [vendorId]);

  useEffect(() => {
    // Check if form has changes
    if (coinData) {
      const valueChanged =
        formData.coin_value_per_rupee !==
        (coinData.coin_value_per_rupee || "1.00");
      const enabledChanged =
        formData.custom_coin_value_enabled !==
        (coinData.custom_coin_value_enabled || false);
      setHasChanges(valueChanged || enabledChanged);
    }
  }, [formData, coinData]);

  const fetchCoinSettings = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch vendor-specific settings
      const vendorData = await coinSettingsService.getVendorSettings(vendorId);
      setCoinData(vendorData);

      // Fetch global default
      const globalData = await coinSettingsService.getGlobalSettings();
      setGlobalDefault(globalData);

      // Set form data
      setFormData({
        coin_value_per_rupee: vendorData.coin_value_per_rupee || "1.00",
        custom_coin_value_enabled:
          vendorData.custom_coin_value_enabled || false,
      });
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Failed to fetch coin settings";
      setError(errorMessage);
      toast.error(errorMessage);
      console.error("Failed to fetch coin settings:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const coinValue = parseFloat(formData.coin_value_per_rupee);

    // Validation
    if (isNaN(coinValue) || coinValue <= 0) {
      toast.error("Coin value must be greater than 0");
      return;
    }

    if (coinValue > 100) {
      toast.error("Coin value cannot exceed 100");
      return;
    }

    try {
      setSaving(true);

      await coinSettingsService.updateVendorSettings(vendorId, {
        coin_value_per_rupee: coinValue,
        custom_coin_value_enabled: formData.custom_coin_value_enabled,
      });

      toast.success("Coin settings updated successfully");
      await fetchCoinSettings(); // Refresh data
      onUpdate?.(); // Notify parent component
    } catch (err: any) {
      console.error("Failed to update coin settings:", err);
      toast.error(
        err.response?.data?.message || "Failed to update coin settings"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (coinData) {
      setFormData({
        coin_value_per_rupee: coinData.coin_value_per_rupee || "1.00",
        custom_coin_value_enabled: coinData.custom_coin_value_enabled || false,
      });
    }
  };

  // ✅ CORRECTED: Calculate redemption examples
  const calculateExample = () => {
    const coinValue = parseFloat(formData.coin_value_per_rupee);
    if (isNaN(coinValue) || coinValue <= 0)
      return { 
        discount10Coins: "0.00", 
        coinsFor100Discount: 0,
        billExample: { original: 1000, coinsUsed: 1, discount: 0, finalAmount: 1000 }
      };

    return {
      // Customer redeems 10 coins → gets X discount
      discount10Coins: (10 * coinValue).toFixed(2),
      
      // Customer wants ₹100 discount → needs X coins
      coinsFor100Discount: Math.ceil(100 / coinValue),

      // Bill payment example
      billExample: {
        original: 1000,
        coinsUsed: 1,
        discount: coinValue,
        finalAmount: 1000 - coinValue,
      }
    };
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">⚠️ {error}</p>
        <button
          onClick={fetchCoinSettings}
          className="mt-2 text-sm text-yellow-700 hover:text-yellow-900 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  const example = calculateExample();
  const isMoreFavorable =
    globalDefault &&
    parseFloat(formData.coin_value_per_rupee) >
      parseFloat(globalDefault.setting_value);
  const isLessFavorable =
    globalDefault &&
    parseFloat(formData.coin_value_per_rupee) <
      parseFloat(globalDefault.setting_value);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center">
          <Coins className="text-orange-600" size={20} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Coin Redemption Settings
          </h3>
          <p className="text-sm text-gray-600">
            Configure how much discount customers get when redeeming coins at {vendorName}
          </p>
        </div>
      </div>

      {/* Current Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-1">Current Redemption Value</p>
          <p className="text-3xl font-bold">
            ₹{coinData?.effective_coin_value.toFixed(2)}
          </p>
          <p className="text-xs opacity-75 mt-2">discount per coin redeemed</p>
        </div>

        <div
          className={`bg-gradient-to-br rounded-lg p-6 text-white ${
            coinData?.is_using_custom
              ? "from-green-500 to-green-600"
              : "from-gray-500 to-gray-600"
          }`}
        >
          <p className="text-sm opacity-90 mb-1">Rate Type</p>
          <p className="text-2xl font-bold">
            {coinData?.is_using_custom ? "Custom Rate" : "Global Default"}
          </p>
          <p className="text-xs opacity-75 mt-2">
            {coinData?.is_using_custom
              ? "Vendor-specific redemption rate"
              : "Using system default rate"}
          </p>
        </div>
      </div>

      {/* Global Default Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Info className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900">
              Global Default Redemption Rate
            </h4>
            <p className="text-sm text-blue-700 mt-1">
              Current global default:{" "}
              <strong>
                1 coin = ₹{globalDefault?.setting_value || "1.00"} discount
              </strong>
            </p>
            <p className="text-xs text-blue-600 mt-1">
              This is the standard rate applied to all vendors who haven't set a custom redemption value.
            </p>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-lg p-6 space-y-6"
      >
        <h4 className="font-semibold text-gray-900 flex items-center gap-2">
          <Coins size={18} />
          Configure Coin Redemption Value
        </h4>

        {/* Enable Custom Rate Toggle */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="custom_enabled"
              checked={formData.custom_coin_value_enabled}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  custom_coin_value_enabled: e.target.checked,
                })
              }
              className="mt-1 h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded cursor-pointer"
            />
            <div className="flex-1">
              <label
                htmlFor="custom_enabled"
                className="font-medium text-gray-900 cursor-pointer"
              >
                Enable Custom Redemption Rate
              </label>
              <p className="text-sm text-gray-600 mt-1">
                Set a custom discount rate for coin redemptions at this vendor. 
                Higher rates attract more customers but vendor absorbs the difference.
              </p>
            </div>
          </div>
        </div>

        {/* Coin Value Input - Only show when custom is enabled */}
        {formData.custom_coin_value_enabled && (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="coin_value"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Redemption Value (₹ per coin)
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="coin_value"
                  step="0.01"
                  min="0.01"
                  max="100"
                  value={formData.coin_value_per_rupee}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      coin_value_per_rupee: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors"
                  placeholder="1.00"
                  required
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <span className="text-gray-500 text-sm font-medium">
                    ₹/coin
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                💡 Higher values = customers get MORE discount per coin, making your store more attractive
              </p>
            </div>

            {/* ✅ CORRECTED: Redemption Examples */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start gap-2 mb-3">
                <TrendingUp
                  className="text-orange-600 flex-shrink-0"
                  size={18}
                />
                <h5 className="font-semibold text-orange-900">
                  Redemption Examples
                </h5>
              </div>
              <div className="space-y-2.5">
                {/* Example 1: Redeem 10 coins */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-orange-700">
                    Customer redeems 10 coins
                  </span>
                  <span className="font-bold text-orange-900 text-lg">
                    → Saves ₹{example.discount10Coins}
                  </span>
                </div>
                <div className="h-px bg-orange-200"></div>
                
                {/* Example 2: Coins needed for ₹100 discount */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-orange-700">
                    For ₹100 discount, needs
                  </span>
                  <span className="font-bold text-orange-900 text-lg">
                    → {example.coinsFor100Discount} coins
                  </span>
                </div>
              </div>

              {/* ✅ ADDED: Bill Payment Example */}
              <div className="mt-3 pt-3 border-t border-orange-200">
                <div className="flex items-center gap-2 mb-2">
                  <Receipt size={14} className="text-orange-600" />
                  <p className="text-xs text-orange-700 font-semibold">
                    Bill Payment Example:
                  </p>
                </div>
                <div className="bg-white rounded-lg p-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Original Bill:</span>
                    <span className="font-medium text-gray-900">₹{example.billExample.original}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer Uses:</span>
                    <span className="font-medium text-orange-700">{example.billExample.coinsUsed} coin</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount Applied:</span>
                    <span className="font-medium text-green-600">-₹{example.billExample.discount.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-gray-200"></div>
                  <div className="flex justify-between">
                    <span className="text-gray-900 font-semibold">Customer Pays:</span>
                    <span className="font-bold text-gray-900">₹{example.billExample.finalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-orange-600">
                    <span>Vendor Receives:</span>
                    <span className="font-medium">
                      {example.billExample.coinsUsed} coin (₹{globalDefault?.setting_value || "1.00"} value)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison with Global */}
            {globalDefault &&
              parseFloat(formData.coin_value_per_rupee) !==
                parseFloat(globalDefault.setting_value) && (
                <div
                  className={`border rounded-lg p-4 ${
                    isMoreFavorable
                      ? "bg-green-50 border-green-200"
                      : "bg-yellow-50 border-yellow-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className={`flex-shrink-0 ${
                        isMoreFavorable ? "text-green-600" : "text-yellow-600"
                      }`}
                      size={18}
                    />
                    <p
                      className={`text-sm ${
                        isMoreFavorable ? "text-green-800" : "text-yellow-800"
                      }`}
                    >
                      {isMoreFavorable && (
                        <>
                          ✅ <strong>More favorable</strong> than global default
                          - Customers get better discounts here, making your store more attractive.
                          You absorb ₹{(parseFloat(formData.coin_value_per_rupee) - parseFloat(globalDefault.setting_value)).toFixed(2)} per coin.
                        </>
                      )}
                      {isLessFavorable && (
                        <>
                          ⚠️ <strong>Less favorable</strong> than global default
                          - Customers get smaller discounts here. This may make them prefer other vendors.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
          <button
            type="submit"
            disabled={saving || !hasChanges}
            className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={saving || !hasChanges}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw size={18} />
            Reset
          </button>

          {hasChanges && (
            <span className="text-sm text-gray-500 ml-2">
              You have unsaved changes
            </span>
          )}
        </div>
      </form>

      {/* ✅ CORRECTED: Information Panel */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h5 className="font-semibold text-gray-900 mb-3">
          💡 How Coin Redemption Works
        </h5>
        <div className="space-y-2.5 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5 font-bold">•</span>
            <span>
              <strong className="text-gray-900">
                Higher values (e.g., 2.00):
              </strong>{" "}
              Customers get MORE discount per coin redeemed. 
              Example: Bill ₹1,000 - 1 coin = Customer pays ₹998 (₹2 discount).
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5 font-bold">•</span>
            <span>
              <strong className="text-gray-900">
                Lower values (e.g., 0.50):
              </strong>{" "}
              Customers get LESS discount per coin. 
              Example: Bill ₹1,000 - 2 coins = Customer pays ₹999 (₹1 discount).
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5 font-bold">•</span>
            <span>
              <strong className="text-gray-900">Vendor wallet:</strong>{" "}
              You always receive coins at global value (₹{globalDefault?.setting_value || "1.00"} per coin), 
              regardless of your custom redemption rate. The difference is your marketing cost.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5 font-bold">•</span>
            <span>
              <strong className="text-gray-900">When disabled:</strong>{" "}
              Your store uses the global default (1 coin = ₹{globalDefault?.setting_value || "1.00"} discount).
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5 font-bold">•</span>
            <span>
              <strong className="text-gray-900">Strategy tip:</strong>{" "}
              Higher redemption values attract more customers with better deals, 
              but you absorb the difference between your rate and the global rate as a marketing expense.
            </span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-600 mt-0.5 font-bold">•</span>
            <span>
              <strong className="text-gray-900">Important:</strong>{" "}
              Changes apply to all future transactions. Existing transactions remain unchanged.
            </span>
          </div>
        </div>
      </div>

      {/* Vendor Information */}
      {coinData && (
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">
            Current Configuration
          </h4>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Vendor ID:</span>
              <span className="font-mono text-sm text-gray-900">
                {coinData.vendor_id.slice(0, 8)}...
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Business Name:</span>
              <span className="font-medium text-gray-900">
                {coinData.business_name || vendorName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Custom Rate Enabled:</span>
              <span
                className={`font-medium ${
                  coinData.custom_coin_value_enabled
                    ? "text-green-600"
                    : "text-gray-600"
                }`}
              >
                {coinData.custom_coin_value_enabled ? "Yes" : "No"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Current Redemption Rate:</span>
              <span className="font-bold text-gray-900">
                1 coin = ₹{coinData.effective_coin_value.toFixed(2)} discount
              </span>
            </div>
            {coinData.custom_coin_value_enabled && globalDefault && (
              <div className="flex justify-between text-orange-600">
                <span>Marketing Cost per Coin:</span>
                <span className="font-bold">
                  ₹{(coinData.effective_coin_value - parseFloat(globalDefault.setting_value)).toFixed(2)}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
