export interface Lead {
  id: string;
  customer_name: string;
  mobile: string;
  country_code: string;
  place?: string;
  ward?: string;
  panchayat_or_municipality?: string;
  taluk?: string;
  city?: string;
  district?: string;
  pincode?: string;
  age?: string;
  status: LeadStatus;
  verification_status?: string;
  remark?: string;
  assigned_to?: string;
  assigned_by?: string;
  assigned_at?: string;
  registration_date?: string;
  telecaller_name?: string;
  last_called_at?: string;
  next_follow_up?: string;
  import_batch?: string;
  source?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
}

export enum LeadStatus {
  NEW = 'new',
  ASSIGNED = 'assigned',
  CALLED = 'called',
  INTERESTED = 'interested',
  NOT_INTERESTED = 'not_interested',
  CALLBACK_REQUESTED = 'callback_requested',
  NO_ANSWER = 'no_answer',
  INVALID = 'invalid',
  CONVERTED = 'converted',
  CLOSED = 'closed',
}

export interface LeadCallLog {
  id: string;
  lead_id: string;
  telecaller_id: string;
  call_outcome: string;
  call_duration: string;
  notes?: string;
  next_follow_up_date?: string;
  created_at: string;
  updated_at: string;
}

export interface LeadStatusHistory {
  id: string;
  lead_id: string;
  old_status: string;
  new_status: string;
  changed_by: string;
  remark?: string;
  created_at: string;
  updated_at: string;
}

export interface LeadImportResponse {
  message: string;
  totalRows: number;
  successCount: number;
  errorCount: number;
  importBatch: string;
  errors?: Array<{
    row: number;
    error: string;
  }>;
}

export interface LeadAssignRequest {
  assigned_to: string;
  reason?: string;
}

export interface LeadStatusUpdateRequest {
  status: LeadStatus;
  remark?: string;
  call_outcome?: string;
  call_duration?: string;
  next_follow_up?: string;
}

export interface LeadPerformanceMetrics {
  totalLeadsAssigned: number;
  leadsByStatus: Record<LeadStatus, number>;
  totalCallsMade: number;
  conversionRate: number;
}
