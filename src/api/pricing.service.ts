// src/api/pricing.service.ts

import { http } from '@/api/client';

const API_VERSION = 'v1';

export interface TimeSlot {
  id: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  is_peak_time: boolean;
  coin_multiplier: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LocationPricing {
  id: string;
  granularity_level: string;
  coin_cost_per_day: string;
  display_order: number;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TimeSlotFormData {
  day_of_week: string;
  start_time: string;
  end_time: string;
  is_peak_time: boolean;
  coin_multiplier: number;
  description?: string;
}

export interface UpdateTimeSlotData {
  start_time?: string;
  end_time?: string;
  is_peak_time?: boolean;
  coin_multiplier?: number;
  description?: string;
  is_active?: boolean;
}

// ✅ NEW: Add this interface
export interface LocationPricingTier {
  id: string;
  granularity_level: string;
  tier_name: string;
  min_subscribers: number;
  max_subscribers: number | null;
  base_price_per_day: string;
  multiplier: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

class PricingService {
  private basePath = `/${API_VERSION}/admin/pricing`;

  // ============================================
  // TIME SLOT PRICING
  // ============================================

  /**
   * Get all time slots
   */
  async getAllTimeSlots(): Promise<{
    all_slots: TimeSlot[];
    grouped_by_day: Record<string, TimeSlot[]>;
  }> {
    const response = await http.get<{
      success: boolean;
      data: {
        all_slots: TimeSlot[];
        grouped_by_day: Record<string, TimeSlot[]>;
      };
    }>(`${this.basePath}/time-slots`);
    return response.data.data;
  }

  /**
   * Get time slots for a specific day
   */
  async getTimeSlotsForDay(dayOfWeek: string): Promise<TimeSlot[]> {
    const response = await http.get<{
      success: boolean;
      data: TimeSlot[];
    }>(`${this.basePath}/time-slots/day/${dayOfWeek}`);
    return response.data.data;
  }

  /**
   * Create new time slot
   */
  async createTimeSlot(data: TimeSlotFormData): Promise<TimeSlot> {
    const response = await http.post<{
      success: boolean;
      data: TimeSlot;
    }>(`${this.basePath}/time-slots`, data);
    return response.data.data;
  }

  /**
   * Update time slot
   */
  async updateTimeSlot(id: string, data: UpdateTimeSlotData): Promise<TimeSlot> {
    const response = await http.put<{
      success: boolean;
      data: TimeSlot;
    }>(`${this.basePath}/time-slots/${id}`, data);
    return response.data.data;
  }

  /**
   * Delete time slot
   */
  async deleteTimeSlot(id: string): Promise<void> {
    await http.delete(`${this.basePath}/time-slots/${id}`);
  }

  /**
   * Toggle time slot active status
   */
  async toggleTimeSlot(id: string): Promise<TimeSlot> {
    const response = await http.put<{
      success: boolean;
      data: TimeSlot;
    }>(`${this.basePath}/time-slots/${id}/toggle`);
    return response.data.data;
  }

  // ============================================
  // LOCATION PRICING
  // ============================================

  /**
   * Get all location pricing
   */
  async getAllLocationPricing(): Promise<LocationPricing[]> {
    const response = await http.get<{
      success: boolean;
      data: LocationPricing[];
    }>(`${this.basePath}/location`);
    return response.data.data;
  }

  /**
   * Update location pricing
   */
  async updateLocationPricing(
    id: string,
    data: { coin_cost_per_day: number; is_active?: boolean }
  ): Promise<LocationPricing> {
    const response = await http.put<{
      success: boolean;
      data: LocationPricing;
    }>(`${this.basePath}/location/${id}`, data);
    return response.data.data;
  }

  /**
   * Toggle location pricing active status
   */
  async toggleLocationPricing(id: string): Promise<LocationPricing> {
    const response = await http.put<{
      success: boolean;
      data: LocationPricing;
    }>(`${this.basePath}/location/${id}/toggle`);
    return response.data.data;
  }

  // ============================================
  // LOCATION TIERS PRICING (NEW)
  // ============================================

  async getAllLocationPricingTiers(): Promise<LocationPricingTier[]> {
    const response = await http.get('/v1/admin/pricing/location/tiers'); // Corrected Path
    return response.data.data;
  }

  async createLocationPricingTier(data: any): Promise<LocationPricingTier> {
    const response = await http.post('/v1/admin/pricing/location/tiers', data);
    return response.data.data;
  }

  async updateLocationPricingTier(
    id: string,
    data: {
      min_subscribers?: number;
      max_subscribers?: number | null;
      base_price_per_day?: number;
      multiplier?: number;
      is_active?: boolean;
    }
  ): Promise<LocationPricingTier> {
    const response = await http.put(`/v1/admin/pricing/location/tiers/${id}`, data);
    return response.data.data;
  }

  async toggleLocationPricingTier(id: string): Promise<LocationPricingTier> {
    const response = await http.put(`/v1/admin/pricing/location/tiers/${id}/toggle`);
    return response.data.data;
  }

  async deleteLocationPricingTier(id: string): Promise<void> {
    await http.delete(`/v1/admin/pricing/location/tiers/${id}`);
  }
}

export const pricingService = new PricingService();
