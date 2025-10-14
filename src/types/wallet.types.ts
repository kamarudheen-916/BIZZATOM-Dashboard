import { TransactionType, WalletTransactionType } from './enums';

export interface Wallet {
  id: string;
  user_id: string;
  current_balance: number;
  total_earned: number;
  total_redeemed: number;
  created_at: string;
  updated_at: string;
}

export interface WalletTransaction {
  id: string;
  user_id: string;
  transaction_type: TransactionType;
  transaction_id: string | null;
  points: number;
  expiry_date: string | null;
  is_expired: boolean;
  name: string;
  type: WalletTransactionType;
  created_at: string;
  updated_at: string;
}

export interface WalletTransactionsResponse {
  data: WalletTransaction[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// For future backend endpoint
export interface AddCoinsPayload {
  coins: number;
  reason?: string;
}
