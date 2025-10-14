import { http } from '@/api/client';
import type {
  ApprovalHistory,
  ApprovalsResponse,
  ApprovalUpdatePayload,
  ApprovalFilters,
} from '@/types/approval.types';

const API_VERSION = 'v1';

class ApprovalService {
  private basePath = `/${API_VERSION}/approval-history`;

  /**
   * Fetch all approval requests (Admin)
   */
  async fetchAllApprovals(
    page: number = 1,
    limit: number = 10,
    filters?: ApprovalFilters
  ): Promise<ApprovalsResponse> {
    try {
    const params: any = { page, limit };

    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = filters.status;
    if (filters?.data_type) params.data_type = filters.data_type;

    const response = await http.get<ApprovalsResponse>(this.basePath, {
      params,
    });
    console.log('All approval history response-----', response);
    return response.data;
    } catch (error) {
      console.error('Error fetching all approval history:', error);
      throw error;
    }
  }

  /**
   * Fetch vendor's own approval requests
   */
  async fetchVendorApprovals(
    page: number = 1,
    limit: number = 10,
    filters?: ApprovalFilters
  ): Promise<ApprovalsResponse> {
    try {
      const params: any = { page, limit };
    
    if (filters?.search) params.search = filters.search;
    if (filters?.status) params.status = filters.status;
    
    console.log('/*/*/*** Vendor approval history called *****/');
    const response = await http.get<ApprovalsResponse>(
      `${this.basePath}/vendor`,
      { params }
    );
    console.log('Approval history of vendor ***** response', response);
    return response.data;
    } catch (error) {
      console.error('Error fetching vendor approval history:', error);
      throw error;
    }
  }

  /**
   * Approve or reject approval request (Admin)
   */
  async processApproval(
    approvalId: string,
    payload: ApprovalUpdatePayload
  ): Promise<ApprovalHistory> {
    const response = await http.patch<ApprovalHistory>(
      `${this.basePath}/change-approval-status`,
      payload,
      {
        params: { approval_request_id: approvalId },
      }
    );
    return response.data;
  }

  /**
   * Update approval request data
   */
  async updateApproval(
    id: string,
    dataSnapshot: Record<string, any>
  ): Promise<ApprovalHistory> {
    const response = await http.patch<ApprovalHistory>(
      `${this.basePath}/${id}`,
      { data_snapshot: dataSnapshot }
    );
    return response.data;
  }

  /**
   * Soft delete approval request
   */
  async softDeleteApproval(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/soft`);
  }

  /**
   * Hard delete approval request
   */
  async hardDeleteApproval(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}/hard`);
  }
}

export const approvalService = new ApprovalService();
