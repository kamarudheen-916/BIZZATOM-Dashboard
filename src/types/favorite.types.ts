export interface UserFavourite {
  id: string;
  user_id: string;
  vendor_id: string;
  created_at: string;
  updated_at: string;
}

export interface FavoriteUser {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone_number: string;
  created_at: string;
}

export interface FavoriteUsersResponse {
  data: FavoriteUser[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
