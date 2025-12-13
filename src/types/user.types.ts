export enum UserRole {
  SUPER_ADMIN = "super_admin",
  ADMIN = "admin",
  VENDOR = "vendor",
  FRANCHISE = "franchise",
  USER = "user",
}

export enum UserStatus {
  ACTIVE = "active",
  PENDING = "pending",
  FROZEN = "frozen",
  REJECTED = "rejected",
  BLOCKED = "blocked",
  DELETED = "deleted",
}

export enum Gender {
  MALE = "male",
  FEMALE = "female",
  OTHER = "other",
}

export enum MaritalStatus {
  UNMARRIED = "unmarried",
  MARRIED = "married",
  OTHERS = "others",
}

export interface UserProfile {
  user_id: string;
  profile_image_url?: string;
  date_of_birth?: string;
  gender?: Gender;
  marital_status?: MaritalStatus;
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: string;
  first_name?: string;
  last_name?: string;
  country_code: string;
  phone_number: string;
  email?: string;
  role: UserRole;
  status: UserStatus;
  country?: string;
  state?: string;
  district?: string;
  city?: string;
  franchise_id?: string;
  referral_code?: string;
  pincode?: string;
  digipin?: string;
  latitude?: string;
  longitude?: string;
  last_login?: string;
  created_at?: string;
  updated_at?: string;
  userProfile?: UserProfile;
  date_of_birth?: string; // Added for easier access
  gender?: Gender;
  marital_status?: MaritalStatus;
  profile_image_url?: string;
  current_balance?: number;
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

export interface WalletDetails {
  user_id: string;
  current_balance: number;
  total_earned: number;
  total_redeemed: number;
  transactions: Transaction[];
}

export interface ReferralInfo {
  referral_code: string;
  referred_users: User[];
  total_referrals: number;
}

export interface FavoriteShop {
  id: string;
  user_id: string;
  shop_id: string;
  shop_name: string;
  shop_logo?: string;
  added_at: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface UsersResponse {
  data: User[];
  meta: PaginationMeta;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreateUserPayload {
  first_name: string;
  last_name: string;
  phone_number: string;
  country_code: string;
  email?: string;
  date_of_birth?: string;
  gender?: Gender;
  marital_status?: MaritalStatus;
  role?: UserRole;
  profile_image?: File;
}

export interface UpdateUserPayload extends Partial<CreateUserPayload> {
  status?: UserStatus;
}


export interface UserFilters {
  status?: UserStatus;
  gender?: string[]; // ✅ Keep as array in type
  marital_status?: string[]; // ✅ Keep as array in type
  country?: string[]; // ✅ Keep as array in type
  state?: string[]; // ✅ Keep as array in type
  district?: string[]; // ✅ Keep as array in type
  city?: string[]; // ✅ Keep as array in type
  date_from?: string;
  date_to?: string;
  age_from?: number;
  age_to?: number;
  sort_order?: 'asc' | 'desc';
  includeDeleted?: boolean;
  page?: number;
  limit?: number;
  search?: string;
  birth_year?: number;
}
