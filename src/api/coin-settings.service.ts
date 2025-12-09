// src/api/coin-settings.service.ts

import { http } from '@/api/client';

const API_VERSION = 'v1';

export interface CoinValueData {
  vendor_id: string;
  business_name: string;
  coin_value_per_rupee: string;
  custom_coin_value_enabled: boolean;
  effective_coin_value: number;
  is_using_custom: boolean;
}

export interface GlobalCoinValue {
  setting_key: string;
  setting_value: string;
  description: string;
}

export interface UpdateVendorCoinSettingsPayload {
  coin_value_per_rupee: number;
  custom_coin_value_enabled: boolean;
}

class CoinSettingsService {
  private basePath = `/${API_VERSION}/admin/coin-settings`;

  /**
   * Get global coin settings
   */
  async getGlobalSettings(): Promise<GlobalCoinValue> {
    const response = await http.get<GlobalCoinValue>(`${this.basePath}/global`);
    return response.data;
  }

  /**
   * Update global coin settings
   */
  async updateGlobalSettings(coinValuePerRupee: number): Promise<GlobalCoinValue> {
    const response = await http.put<GlobalCoinValue>(`${this.basePath}/global`, {
      coin_value_per_rupee: coinValuePerRupee,
    });
    return response.data;
  }

  /**
   * Get all vendors' coin settings
   */
  async getAllVendorsSettings(): Promise<CoinValueData[]> {
    const response = await http.get<CoinValueData[]>(`${this.basePath}/vendors`);
    return response.data;
  }

  /**
   * Get specific vendor's coin settings
   */
  async getVendorSettings(vendorId: string): Promise<CoinValueData> {
    const response = await http.get<CoinValueData>(`${this.basePath}/vendors/${vendorId}`);
    return response.data;
  }

  /**
   * Update vendor's coin settings
   */
  async updateVendorSettings(
    vendorId: string,
    payload: UpdateVendorCoinSettingsPayload
  ): Promise<CoinValueData> {
    const response = await http.put<CoinValueData>(
      `${this.basePath}/vendors/${vendorId}`,
      payload
    );
    return response.data;
  }
}

export const coinSettingsService = new CoinSettingsService();
