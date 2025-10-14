// All backend enums mapped to frontend

// User & Vendor Roles
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  VENDOR = 'vendor',
  FRANCHISE = 'franchise',
  USER = 'user',
}

// Status Enums
export enum UserStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  FROZEN = 'frozen',
  REJECTED = 'rejected',
  BLOCKED = 'blocked',
  DELETED = 'deleted',
}

// Offer Enums
export enum OfferType {
  PERCENTAGE = 'percentage',
  FIXED_AMOUNT = 'fixed_amount',
  BUY_X_GET_Y = 'buy_x_get_y',
}

export enum OfferStatus {
  SCHEDULED = 'scheduled',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
}

// Promotion Enums
export enum AudienceType {
  ALL = 'all',
  USERS = 'users',
  VENDORS = 'vendors',
}

// Approval Enums
export enum ApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum ApprovalType {
  OFFER = 'offer',
  PROMOTION = 'promotion',
}

// Transaction Enums
export enum TransactionType {
  CREDIT = 'credit',
  DEBIT = 'debit',
}

export enum WalletTransactionType {
  SIGNUP_BONUS = 'signup_bonus',
  REFERRAL_BONUS = 'referral_bonus',
  PURCHASE_EARNED = 'purchase_earned',
  POINTS_REDEEMED = 'points_redeemed',
  MANUAL_ADJUSTMENT = 'manual_adjustment',
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum PaymentType {
  VENDOR_PAYMENT = 'vendor_payment',
  INSTANT_POINTS = 'instant_points',
}

// Business Category
export enum BusinessCategory {
  LARGE_BUSINESS = 'large_business',
  SMALL_BUSINESS = 'small_business',
}

// Gender
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}

// Marital Status
export enum MaritalStatus {
  SINGLE = 'single',
  MARRIED = 'married',
  DIVORCED = 'divorced',
  WIDOWED = 'widowed',
}
