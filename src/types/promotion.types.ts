import { AudienceType, OfferStatus } from './enums';

export interface Promotion {
  id: string;
  vendor_id: string | null;
  title: string | null;
  image_url: string | null;
  total_amount: string | null;
  target_audience: AudienceType;
  status: OfferStatus;
  valid_from: string | null;
  valid_until: string | null;
  deep_link: string | null;
  click_count: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CreatePromotionPayload {
  vendor_id?: string;
  title: string;
  total_amount: number;
  target_audience: AudienceType;
  valid_from: string;
  valid_until: string;
  deep_link?: string;
  image?: File;
}

export interface UpdatePromotionPayload {
  title?: string;
  total_amount?: number;
  target_audience?: AudienceType;
  valid_from?: string;
  valid_until?: string;
  deep_link?: string;
  image?: File;
}

export interface PromotionFilters {
  search?: string;
  includeDeleted?: boolean;
  status?: OfferStatus[];
  vendor_id?: string[];
  target_audience?: AudienceType[];
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PromotionsResponse {
  data: Promotion[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
