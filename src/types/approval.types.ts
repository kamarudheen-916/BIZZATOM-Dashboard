import { ApprovalStatus, ApprovalType } from './enums';

export interface ApprovalHistory {
  id: string;
  data_id: string | null;
  data_type: ApprovalType;
  data_snapshot: Record<string, any> | null;
  status: ApprovalStatus;
  reviewed_by: string | null;
  requested_by: string | null;
  admin_comment: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ApprovalUpdatePayload {
  status: ApprovalStatus;
  admin_comment?: string;
}

export interface ApprovalFilters {
  search?: string;
  status?: ApprovalStatus;
  data_type?: ApprovalType;
  page?: number;
  limit?: number;
}

export interface ApprovalsResponse {
  data: ApprovalHistory[];
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}