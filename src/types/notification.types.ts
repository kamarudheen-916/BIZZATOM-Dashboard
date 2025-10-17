export enum NotificationTargetType {
  ALL = 'ALL',                    // ✅ Match backend
  MULTIPLE = 'MULTIPLE',
  INDIVIDUAL = 'INDIVIDUAL',
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  USER = 'USER',
  VENDOR = 'VENDOR',
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  target_type: NotificationTargetType;
  target_user_id?: string;
  schedule_at?: string;
  created_at: string;
  updated_at: string;
  created_by: string;
  creator_name?: string;
  read_count?: number;
  total_sent?: number;
}

export interface NotificationStats {
  totalUsers: number;
  totalVendors: number;
  totalAdmins: number;
  sentToday: number;
}

export interface NotificationHistoryResponse {
  data: Notification[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateNotificationPayload {
  title: string;
  body: string;
  target_type: NotificationTargetType;
  target_user_id?: string;
  target_user_ids?: string[];
  data?: Record<string, string>;
  schedule_at?: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  title: string;
  body: string;
  description?: string;
  is_active: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTemplatePayload {
  name: string;
  title: string;
  body: string;
  description?: string;
  is_active?: boolean;
}
