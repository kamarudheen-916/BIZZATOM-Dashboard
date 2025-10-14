import { OfferType, OfferStatus } from './enums';

export interface Offer {
  id: string;
  vendor_id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  offer_type: OfferType;
  discount_value: string | null;
  is_paid_offer: boolean;
  promotion_cost: string | null;
  valid_from: string | null;
  valid_until: string | null;
  status: OfferStatus;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CreateOfferPayload {
  vendor_id?: string; // Optional, filled by backend for vendors
  title: string;
  description: string;
  offer_type: OfferType;
  discount_value: number;
  promotion_cost: number;
  valid_from?: string;
  valid_until?: string;
  is_paid_offer: boolean;
  image?: File;
}

export interface UpdateOfferPayload {
  title?: string;
  description?: string;
  offer_type?: OfferType;
  discount_value?: number;
  promotion_cost?: number;
  valid_from?: string;
  valid_until?: string;
  is_paid_offer?: boolean;
  image?: File;
}

export interface OfferFilters {
  search?: string;
  includeDeleted?: boolean;
  status?: OfferStatus[];
  vendor_id?: string;
  offer_type?: OfferType[];
  target_audience?: string[];
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface OffersResponse {
  data: Offer[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
