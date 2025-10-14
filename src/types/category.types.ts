export interface Category {
  id: string;
  name: string;
  description: string | null;
  icon_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CreateCategoryPayload {
  name: string;
  description?: string;
  icon_url: string; // URL or emoji
  sort_order: number;
}

export interface UpdateCategoryPayload {
  name?: string;
  description?: string;
  icon_url?: string;
  sort_order?: number;
}

export interface CategoryFilters {
  search?: string;
  is_active?: boolean;
  includeDeleted?: boolean;
}
