import { http } from './client';
import type {
  CreateNotificationPayload,
  CreateTemplatePayload,
  Notification,
  NotificationHistoryResponse,
  NotificationStats,
  NotificationTemplate,
} from '@/types/notification.types';

class NotificationService {
  private basePath = '/v1/notifications';

  // Send notification
  async sendNotification(data: CreateNotificationPayload): Promise<{ message: string }> {
    const response = await http.post<{ message: string }>(this.basePath, data);
    return response.data;
  }

  // Get notification history (for admins)
  async getHistory(
    page: number = 1,
    limit: number = 10,
    type?: string
  ): Promise<NotificationHistoryResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (type && type !== 'all') {
      params.append('type', type);
    }

    const response = await http.get<NotificationHistoryResponse>(
      `${this.basePath}/history?${params.toString()}`
    );
    return response.data;
  }

  // Get notification statistics
  async getStats(): Promise<NotificationStats> {
    const response = await http.get<NotificationStats>(`${this.basePath}/stats`);
    return response.data;
  }

  // Get single notification
  async getNotificationById(id: string): Promise<Notification> {
    const response = await http.get<Notification>(`${this.basePath}/${id}`);
    return response.data;
  }

  // Mark notification as read
  async markAsRead(id: string): Promise<{ message: string }> {
    const response = await http.post<{ message: string }>(
      `${this.basePath}/mark-read/${id}`
    );
    return response.data;
  }

  // Clear all notifications
  async clearAll(): Promise<{ message: string }> {
    const response = await http.post<{ message: string }>(
      `${this.basePath}/clear-all`
    );
    return response.data;
  }

  // Get my notifications (for current user)
  async getMyNotifications(): Promise<Notification[]> {
    const response = await http.get<Notification[]>(
      `${this.basePath}/my-notifications`
    );
    return response.data;
  }

   // Template Management
  async getTemplates(): Promise<NotificationTemplate[]> {
    const response = await http.get<NotificationTemplate[]>(`${this.basePath}/templates`);
    return response.data;
  }

  async getTemplateById(id: string): Promise<NotificationTemplate> {
    const response = await http.get<NotificationTemplate>(`${this.basePath}/templates/${id}`);
    return response.data;
  }

  async createTemplate(data: CreateTemplatePayload): Promise<NotificationTemplate> {
    const response = await http.post<NotificationTemplate>(`${this.basePath}/templates`, data);
    return response.data;
  }

  async updateTemplate(id: string, data: Partial<CreateTemplatePayload>): Promise<NotificationTemplate> {
    const response = await http.patch<NotificationTemplate>(`${this.basePath}/templates/${id}`, data);
    return response.data;
  }

  async deleteTemplate(id: string): Promise<{ message: string }> {
    const response = await http.delete<{ message: string }>(`${this.basePath}/templates/${id}`);
    return response.data;
  }
}

export const notificationService = new NotificationService();
