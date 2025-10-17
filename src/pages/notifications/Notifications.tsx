// src/pages/notifications/Notifications.tsx
import React, { useState } from "react";
import {
  Send,
  Bell,
  Users,
  Store,
  User,
  Clock,
  CheckCircle,
} from "lucide-react";
import { notificationService } from "@/api/notification.service";
import { useNotificationStats } from "@/hooks/useNotificationStats";
import { useNotifications } from "@/hooks/useNotifications";
import { useTemplates } from "@/hooks/useTemplates";
import { TemplateModal } from "@/modals/notificationModals/TemplateModal";
import { UserSearch } from "@/components/common/UserSearch";
import { NotificationTargetType } from "@/types/notification.types";
import { CanAccess } from "@/components/CanAccess"; // ✅ Import permission component
import { usePermissions } from "@/contexts/PermissionContext"; // ✅ Import hook
import type {
  CreateNotificationPayload,
  NotificationTemplate,
} from "@/types/notification.types";
import toast from "react-hot-toast";

export const Notifications: React.FC = () => {
  const { hasPermission } = usePermissions(); // ✅ Get permission checker
  const [activeTab, setActiveTab] = useState("send");
  const [page, setPage] = useState(1);
  const [typeFilter, setTypeFilter] = useState("all");

  // Template management
  const { templates, refetch: refetchTemplates } = useTemplates();
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<NotificationTemplate | null>(null);

  // Selected user info for display
  const [selectedUserInfo, setSelectedUserInfo] = useState<{
    name: string;
    phone: string;
    role: string;
  } | null>(null);

  // Form state
  const [formData, setFormData] = useState<CreateNotificationPayload>({
    title: "",
    body: "",
    target_type: NotificationTargetType.ALL,
  });
  const [loading, setLoading] = useState(false);

  // Fetch stats and notifications
  const { stats } = useNotificationStats();
  const {
    notifications,
    pagination,
    loading: notificationsLoading,
    refetch,
  } = useNotifications(page, 10, typeFilter);

  // ✅ Check tab permissions
  const canSend = hasPermission('notifications.send');
  const canViewHistory = hasPermission('notifications.view_history');

  // ✅ Auto-switch to accessible tab
  React.useEffect(() => {
    if (activeTab === 'send' && !canSend && canViewHistory) {
      setActiveTab('history');
    } else if (activeTab === 'history' && !canViewHistory && canSend) {
      setActiveTab('send');
    }
  }, [activeTab, canSend, canViewHistory]);

  const handleUseTemplate = (template: NotificationTemplate) => {
    setFormData((prev) => ({
      ...prev,
      title: template.title,
      body: template.body,
    }));
    toast.success("Template loaded!");
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    if (name === "target_type" && value !== NotificationTargetType.INDIVIDUAL) {
      setSelectedUserInfo(null);
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        target_user_id: undefined,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUserSelect = (
    userId: string,
    userData: { name: string; phone: string; role: string }
  ) => {
    setFormData((prev) => ({
      ...prev,
      target_user_id: userId,
    }));
    setSelectedUserInfo(userData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.body.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (
      formData.target_type === NotificationTargetType.INDIVIDUAL &&
      !formData.target_user_id
    ) {
      toast.error("Please select a user/vendor to send notification");
      return;
    }

    setLoading(true);

    try {
      await notificationService.sendNotification(formData);
      toast.success("Notification sent successfully!");

      setFormData({
        title: "",
        body: "",
        target_type: NotificationTargetType.ALL,
      });
      setSelectedUserInfo(null);

      if (activeTab === "history") {
        refetch();
      }
    } catch (error: any) {
      console.error("Failed to send notification:", error);
      toast.error(
        error.response?.data?.message || "Failed to send notification"
      );
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      USER: "bg-orange-100 text-orange-800",
      VENDOR: "bg-amber-100 text-amber-800",
      ALL: "bg-blue-100 text-blue-800",
      INDIVIDUAL: "bg-purple-100 text-purple-800",
      MULTIPLE: "bg-green-100 text-green-800",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, any> = {
      USER: User,
      VENDOR: Store,
      ALL: Bell,
      INDIVIDUAL: User,
      MULTIPLE: Users,
    };
    return icons[type] || Bell;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Notification Service
          </h1>
          <p className="text-gray-600 mt-1">
            Send notifications to users, vendors, and manage communication
          </p>
        </div>
      </div>

      {/* Tabs - Only show tabs user has permission to access */}
      <div className="flex space-x-1 bg-orange-50 rounded-xl p-1 border border-orange-100">
        {/* ✅ PERMISSION: Send Tab */}
        <CanAccess permission="notifications.send">
          <button
            onClick={() => setActiveTab("send")}
            className={`flex-1 px-6 py-3 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "send"
                ? "bg-white text-gray-900 shadow-sm border border-orange-200"
                : "text-gray-600 hover:text-orange-600"
            }`}
          >
            Send Notification
          </button>
        </CanAccess>

        {/* ✅ PERMISSION: History Tab */}
        <CanAccess permission="notifications.view_history">
          <button
            onClick={() => setActiveTab("history")}
            className={`flex-1 px-6 py-3 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "history"
                ? "bg-white text-gray-900 shadow-sm border border-orange-200"
                : "text-gray-600 hover:text-orange-600"
            }`}
          >
            Notification History
          </button>
        </CanAccess>
      </div>

      {/* Send Tab - Only render if user has permission */}
      <CanAccess permission="notifications.send">
        {activeTab === "send" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Compose Notification
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="target_type"
                    value={formData.target_type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value={NotificationTargetType.ALL}>
                      All Users & Vendors
                    </option>
                    <option value={NotificationTargetType.USER}>All Users</option>
                    <option value={NotificationTargetType.VENDOR}>
                      All Vendors
                    </option>
                    <option value={NotificationTargetType.INDIVIDUAL}>
                      Individual User/Vendor
                    </option>
                  </select>
                </div>

                {formData.target_type === NotificationTargetType.INDIVIDUAL && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select User/Vendor <span className="text-red-500">*</span>
                    </label>
                    <UserSearch
                      onSelect={handleUserSelect}
                      selectedUserId={formData.target_user_id}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notification Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter notification title..."
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="body"
                    value={formData.body}
                    onChange={handleInputChange}
                    rows={6}
                    placeholder="Write your message here..."
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        title: "",
                        body: "",
                        target_type: NotificationTargetType.ALL,
                      });
                      setSelectedUserInfo(null);
                    }}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-colors"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
                  >
                    <Send size={20} />
                    <span>{loading ? "Sending..." : "Send Notification"}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Stats & Templates Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Stats
                </h3>
                {stats ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users size={16} className="text-orange-600" />
                        <span className="text-sm text-gray-600">Total Users</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {stats.totalUsers.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Store size={16} className="text-orange-600" />
                        <span className="text-sm text-gray-600">
                          Total Vendors
                        </span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {stats.totalVendors.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Bell size={16} className="text-orange-600" />
                        <span className="text-sm text-gray-600">Sent Today</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {stats.sentToday.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    Loading stats...
                  </div>
                )}
              </div>

              {/* Templates */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Templates
                  </h3>

                  {/* ✅ PERMISSION: Create Template */}
                  <CanAccess permission="notifications.create_template">
                    <button
                      onClick={() => {
                        setSelectedTemplate(null);
                        setShowTemplateModal(true);
                      }}
                      className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                    >
                      + New
                    </button>
                  </CanAccess>
                </div>

                <div className="space-y-3">
                  {templates.length === 0 ? (
                    <div className="text-center text-gray-500 text-sm py-4">
                      No templates yet. Create one!
                    </div>
                  ) : (
                    templates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => handleUseTemplate(template)}
                        className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors"
                      >
                        <div className="font-medium text-sm text-gray-900">
                          {template.name}
                        </div>
                        {template.description && (
                          <div className="text-xs text-gray-500 mt-1">
                            {template.description}
                          </div>
                        )}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </CanAccess>

      {/* History Tab - Only render if user has permission */}
      <CanAccess permission="notifications.view_history">
        {activeTab === "history" && (
          <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Notification History
                </h3>
                <select
                  value={typeFilter}
                  onChange={(e) => {
                    setTypeFilter(e.target.value);
                    setPage(1);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                >
                  <option value="all">All Types</option>
                  <option value="USER">User Notifications</option>
                  <option value="VENDOR">Vendor Notifications</option>
                  <option value="INDIVIDUAL">Individual</option>
                </select>
              </div>
            </div>

            {notificationsLoading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              </div>
            ) : notifications.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Bell size={48} className="mx-auto mb-3 opacity-30" />
                <p>No notifications found</p>
              </div>
            ) : (
              <>
                <div className="divide-y divide-gray-200">
                  {notifications.map((notification) => {
                    const TypeIcon = getTypeIcon(notification.target_type);
                    return (
                      <div
                        key={notification.id}
                        className="p-6 hover:bg-orange-50/50 transition-colors"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="p-2 bg-orange-100 rounded-lg">
                            <TypeIcon size={20} className="text-orange-600" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h4 className="text-sm font-medium text-gray-900">
                                  {notification.title}
                                </h4>
                                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                  {notification.body}
                                </p>
                              </div>
                              <span
                                className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(
                                  notification.target_type
                                )}`}
                              >
                                {notification.target_type}
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <div className="flex items-center space-x-4">
                                {notification.creator_name && (
                                  <span>By: {notification.creator_name}</span>
                                )}
                                <div className="flex items-center space-x-1">
                                  <Clock size={12} />
                                  <span>
                                    {new Date(
                                      notification.created_at
                                    ).toLocaleString()}
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <CheckCircle
                                    size={12}
                                    className="text-orange-500"
                                  />
                                  <span>
                                    {notification.read_count || 0}/
                                    {notification.total_sent || 0} reads
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {pagination && pagination.totalPages > 1 && (
                  <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      Showing {(page - 1) * 10 + 1} to{" "}
                      {Math.min(page * 10, pagination.total)} of{" "}
                      {pagination.total} notifications
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors disabled:opacity-50"
                      >
                        Previous
                      </button>
                      {Array.from(
                        { length: Math.min(5, pagination.totalPages) },
                        (_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => setPage(i + 1)}
                            className={`px-3 py-1 rounded text-sm transition-colors ${
                              page === i + 1
                                ? "bg-orange-600 text-white"
                                : "border border-gray-300 hover:bg-orange-50 hover:border-orange-300"
                            }`}
                          >
                            {i + 1}
                          </button>
                        )
                      )}
                      <button
                        onClick={() =>
                          setPage((p) => Math.min(pagination.totalPages, p + 1))
                        }
                        disabled={page === pagination.totalPages}
                        className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-orange-50 hover:border-orange-300 transition-colors disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </CanAccess>

      {/* Template Modal */}
      <TemplateModal
        isOpen={showTemplateModal}
        template={selectedTemplate}
        onClose={() => {
          setShowTemplateModal(false);
          setSelectedTemplate(null);
        }}
        onSubmit={async (data) => {
          try {
            if (selectedTemplate) {
              await notificationService.updateTemplate(selectedTemplate.id, data);
              toast.success("Template updated!");
            } else {
              await notificationService.createTemplate(data);
              toast.success("Template created!");
            }
            refetchTemplates();
          } catch (error: any) {
            toast.error(error.response?.data?.message || "Operation failed");
            throw error;
          }
        }}
      />
    </div>
  );
};
