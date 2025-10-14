export interface AccountDetail {
  id: string;
  upi_id: string;
  account_holder_name: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CreateAccountDetailPayload {
  upi_id: string;
  account_holder_name: string;
  user_id?: string; // For admin creating for vendors
}

export interface UpdateAccountDetailPayload {
  upi_id?: string;
  account_holder_name?: string;
}

export interface AccountDetailsResponse {
  data: AccountDetail[];
}
