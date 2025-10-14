import { http } from '@/api/client';
import type {
  AccountDetail,
  AccountDetailsResponse,
  CreateAccountDetailPayload,
  UpdateAccountDetailPayload,
} from '@/types/account-details.types';

const API_VERSION = 'v1';

class AccountDetailsService {
  private basePath = `/${API_VERSION}/account-details`;

  /**
   * Fetch all account details for a vendor
   * ⚠️ Backend might need this endpoint: GET /account-details?user_id=xxx
   */
  async fetchAccountDetails(userId?: string): Promise<AccountDetailsResponse> {
    const params: any = {};
    if (userId) params.user_id = userId;

    const response = await http.get<AccountDetailsResponse>(this.basePath, {
      params,
    });
    return response.data;
  }

  /**
   * Get single account detail by ID
   */
  async getAccountDetailById(id: string): Promise<AccountDetail> {
    const response = await http.get<AccountDetail>(`${this.basePath}/${id}`);
    return response.data;
  }

  /**
   * Create new UPI account
   */
  async createAccountDetail(
    payload: CreateAccountDetailPayload
  ): Promise<AccountDetail> {
    const response = await http.post<AccountDetail>(this.basePath, payload);
    return response.data;
  }

  /**
   * Update UPI account
   */
  async updateAccountDetail(
    id: string,
    payload: UpdateAccountDetailPayload
  ): Promise<AccountDetail> {
    const response = await http.patch<AccountDetail>(
      `${this.basePath}/${id}`,
      payload
    );
    return response.data;
  }

  /**
   * Delete UPI account
   */
  async deleteAccountDetail(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}`);
  }
}

export const accountDetailsService = new AccountDetailsService();
