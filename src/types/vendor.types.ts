import { UserStatus, UserRole, BusinessCategory } from './enums';

// Business Hours Structure
export interface BusinessHours {
  monday?: DaySchedule;
  tuesday?: DaySchedule;
  wednesday?: DaySchedule;
  thursday?: DaySchedule;
  friday?: DaySchedule;
  saturday?: DaySchedule;
  sunday?: DaySchedule;
}

export interface DaySchedule {
  open?: string; // "09:00"
  close?: string; // "18:00"
  isClosed: boolean;
}

// Core Vendor (User) Type
export interface Vendor {
  id: string;
  first_name: string | null;
  last_name: string | null;
  country_code: string;
  phone_number: string;
  email: string | null;
  role: UserRole;
  status: UserStatus;
  country: string | null;
  state: string | null;
  district: string | null;
  city: string | null;
  franchise_id: string | null;
  referral_code: string | null;
  pincode: string | null;
  digipin: string | null;
  fcm_token: string | null;
  latitude: string | null;
  longitude: string | null;
  last_login: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

// Vendor Profile Type
export interface VendorProfile {
  user_id: string;
  business_name: string | null;
  business_label: string | null;
  description: string | null;
  logo_url: string | null;
  discount_percentage: number | null;
  gst_number: string | null;
  approval_date: string | null;
  approved_by: string | null;
  rating: string | null;
  business_category: BusinessCategory | null;
  category_id: string | null;
  business_hours: BusinessHours | null;
  is_wifi_available: boolean;
  is_home_delivery_available: boolean;
  is_parking_available: boolean;
  is_washroom_available: boolean;
  is_ev_charging_available: boolean;
  facebook_url: string | null;
  instagram_url: string | null;
  website_url: string | null;
  address: string | null;
  landmark: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

// Combined Vendor Details (for detail pages)
export interface VendorDetails extends Vendor {
  vendorProfile: VendorProfile | null;
  category?: Category | null;
  wallet?: WalletDetails | null;
  business_hours?: BusinessHours | null;
  business_name?: string | null;
  business_label?: string | null;
  gst_number?: string | null;
  discount_percentage?: number | null;
  rating?: string | null;
}

// Wallet Details
export interface WalletDetails {
  id: string;
  user_id: string;
  current_balance: number;
  total_earned: number;
  total_redeemed: number;
  created_at: string;
  updated_at: string;
  transactions?: Transaction[];
}

export interface Transaction {
  id: string;
  user_id: string;
  amount: number;
  transaction_type: string;
  transaction_id: string;
  points: number;
  expiry_date?: string;
  is_expired: boolean;
  type?: string;
  created_at: string;
}


// Category Type
export interface Category {
  id: string;
  name: string;
  description: string | null;
  icon_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Create Vendor Payload
export interface CreateVendorPayload {
  first_name: string;
  last_name: string;
  country_code: string;
  phone_number: string;
  email?: string;
  business_name: string;
  description?: string;
  gst_number?: string;
  discount_percentage?: number;
  category_id: string;
  country?: string;
  state?: string;
  district?: string;
  city?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  business_hours?: BusinessHours;
  logo?: File; // For file upload
}

// Update Vendor Payload
export interface UpdateVendorPayload {
  first_name?: string;
  last_name?: string;
  email?: string;
  business_name?: string;
  business_label?: string;
  description?: string;
  gst_number?: string;
  discount_percentage?: number;
  category_id?: string;
  country?: string;
  state?: string;
  district?: string;
  city?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  business_hours?: BusinessHours;
  status?: UserStatus;
  business_category?: BusinessCategory;
  facebook_url?: string;
  instagram_url?: string;
  website_url?: string;
  address?: string;
  landmark?: string;
  is_wifi_available?: boolean;
  is_home_delivery_available?: boolean;
  is_parking_available?: boolean;
  is_washroom_available?: boolean;
  is_ev_charging_available?: boolean;
  logo?: File;
}

// Vendor Filters
export interface VendorFilters {
  search?: string;
  status?: UserStatus;
  country?: string[];
  state?: string[];
  district?: string[];
  city?: string[];
  date_from?: string;
  date_to?: string;
  discount_percentage_from?: number;
  discount_percentage_to?: number;
  approved_by?: string[];
  rating_from?: number;
  rating_to?: number;
  category?: string[];
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  includeDeleted?: boolean;
}

// API Response for Vendor List
export interface VendorsResponse {
  data: VendorDetails[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
