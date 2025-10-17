// src/pages/vendors/PendingApprovals.tsx
import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useApprovals } from '@/hooks/useApprovals';
import { usePagination } from '@/hooks/usePagination';
import { approvalService } from '@/api/approval.service';
import { ApprovalStatus, ApprovalType } from '@/types/enums';
import type { ApprovalHistory, ApprovalFilters } from '@/types/approval.types';
import { ApprovalModal } from '@/modals/vendorModals/ApprovalModal';
import { Pagination } from '@/components/common/Pagination';
import { CanAccess } from '@/components/CanAccess'; // ✅ Import permission component
import { usePermissions } from '@/contexts/PermissionContext'; // ✅ Import hook
import toast from 'react-hot-toast';

export const PendingApprovals: React.FC = () => {
  const { hasPermission } = usePermissions(); // ✅ Get permission checker
  const [filters, setFilters] = useState<ApprovalFilters>({ status: ApprovalStatus.PENDING });
  const [selectedApproval, setSelectedApproval] = useState<ApprovalHistory | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  
  const pagination = usePagination(10);
  const { approvals, loading, error, refetch, meta } = useApprovals(
    pagination.currentPage,
    pagination.pageSize,
    filters
  );

  const handleApprove = async (approvalId: string, adminComment?: string) => {
    try {
      await approvalService.processApproval(approvalId, {
        status: ApprovalStatus.APPROVED,
        admin_comment: adminComment,
      });
      toast.success('Approval approved successfully!');
      refetch();
    } catch (error) {
      toast.error('Failed to approve');
      throw error;
    }
  };

  const handleReject = async (approvalId: string, adminComment: string) => {
    try {
      await approvalService.processApproval(approvalId, {
        status: ApprovalStatus.REJECTED,
        admin_comment: adminComment,
      });
      toast.success('Approval rejected successfully!');
      refetch();
    } catch (error) {
      toast.error('Failed to reject');
      throw error;
    }
  };

  const openApprovalModal = (approval: ApprovalHistory) => {
    setSelectedApproval(approval);
    setShowApprovalModal(true);
  };

  const getTypeBadgeClass = (type: ApprovalType) => {
    switch (type) {
      case ApprovalType.OFFER:
        return 'bg-blue-100 text-blue-800';
      case ApprovalType.PROMOTION:
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: ApprovalStatus) => {
    switch (status) {
      case ApprovalStatus.PENDING:
        return <Clock className="text-yellow-500" size={20} />;
      case ApprovalStatus.APPROVED:
        return <CheckCircle className="text-green-500" size={20} />;
      case ApprovalStatus.REJECTED:
        return <XCircle className="text-red-500" size={20} />;
    }
  };

  // ✅ Check if user can see specific tabs
  const canViewPending = hasPermission('approvals.view_pending');
  const canViewApproved = hasPermission('approvals.view_approved');
  const canViewRejected = hasPermission('approvals.view_rejected');

  // ✅ Auto-switch to first accessible tab if current is restricted
  React.useEffect(() => {
    if (filters.status === ApprovalStatus.PENDING && !canViewPending) {
      if (canViewApproved) {
        setFilters({ status: ApprovalStatus.APPROVED });
      } else if (canViewRejected) {
        setFilters({ status: ApprovalStatus.REJECTED });
      }
    } else if (filters.status === ApprovalStatus.APPROVED && !canViewApproved) {
      if (canViewPending) {
        setFilters({ status: ApprovalStatus.PENDING });
      } else if (canViewRejected) {
        setFilters({ status: ApprovalStatus.REJECTED });
      }
    } else if (filters.status === ApprovalStatus.REJECTED && !canViewRejected) {
      if (canViewPending) {
        setFilters({ status: ApprovalStatus.PENDING });
      } else if (canViewApproved) {
        setFilters({ status: ApprovalStatus.APPROVED });
      }
    }
  }, [filters.status, canViewPending, canViewApproved, canViewRejected]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pending Approvals</h1>
          <p className="text-gray-600 mt-1">Review and approve vendor changes</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            {meta?.total || 0} pending approval{(meta?.total || 0) !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Filter Tabs - Only show tabs user has permission to access */}
      <div className="flex gap-2 border-b border-gray-200">
        {/* ✅ PERMISSION: Pending Tab */}
        <CanAccess permission="approvals.view_pending">
          <button
            onClick={() => setFilters({ status: ApprovalStatus.PENDING })}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filters.status === ApprovalStatus.PENDING
                ? 'border-b-2 border-orange-600 text-orange-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pending
          </button>
        </CanAccess>

        {/* ✅ PERMISSION: Approved Tab */}
        <CanAccess permission="approvals.view_approved">
          <button
            onClick={() => setFilters({ status: ApprovalStatus.APPROVED })}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filters.status === ApprovalStatus.APPROVED
                ? 'border-b-2 border-orange-600 text-orange-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Approved
          </button>
        </CanAccess>

        {/* ✅ PERMISSION: Rejected Tab */}
        <CanAccess permission="approvals.view_rejected">
          <button
            onClick={() => setFilters({ status: ApprovalStatus.REJECTED })}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              filters.status === ApprovalStatus.REJECTED
                ? 'border-b-2 border-orange-600 text-orange-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Rejected
          </button>
        </CanAccess>
      </div>

      {/* Approvals List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-12 text-red-600">
            <p>{error}</p>
          </div>
        ) : approvals?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <p className="text-lg">No approvals found</p>
            <p className="text-sm text-gray-400 mt-1">
              {filters.status === ApprovalStatus.PENDING && 'No pending approvals at the moment'}
              {filters.status === ApprovalStatus.APPROVED && 'No approved items yet'}
              {filters.status === ApprovalStatus.REJECTED && 'No rejected items yet'}
            </p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-gray-200">
              {approvals?.map((approval) => (
                <div key={approval.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(approval.status)}
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeBadgeClass(approval.data_type)}`}>
                          {approval.data_type}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(approval.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        {approval.data_snapshot?.title || 'Approval Request'}
                      </h3>
                      {approval.admin_comment && (
                        <p className="text-sm text-gray-600 mt-2">
                          <span className="font-medium">Admin Comment:</span> {approval.admin_comment}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {/* ✅ PERMISSION: Review Button */}
                      <CanAccess permission="approvals.review">
                        <button
                          onClick={() => openApprovalModal(approval)}
                          className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye size={16} />
                          Review
                        </button>
                      </CanAccess>

                      {/* ✅ Only show approve/reject for pending items */}
                      {approval.status === ApprovalStatus.PENDING && (
                        <>
                          {/* ✅ PERMISSION: Approve Button */}
                          <CanAccess permission="approvals.approve">
                            <button
                              onClick={() => handleApprove(approval.id)}
                              className="flex items-center gap-1 px-3 py-1 text-sm text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            >
                              <CheckCircle size={16} />
                              Approve
                            </button>
                          </CanAccess>

                          {/* ✅ PERMISSION: Reject Button */}
                          <CanAccess permission="approvals.reject">
                            <button
                              onClick={() => {
                                const comment = prompt('Rejection reason:');
                                if (comment) handleReject(approval.id, comment);
                              }}
                              className="flex items-center gap-1 px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <XCircle size={16} />
                              Reject
                            </button>
                          </CanAccess>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {meta && (
              <Pagination
                currentPage={meta.page}
                totalPages={meta.totalPages}
                totalItems={meta.total}
                pageSize={meta.limit}
                onPageChange={pagination.goToPage}
                onPageSizeChange={pagination.setPageSize}
              />
            )}
          </>
        )}
      </div>

      {/* Approval Modal */}
      <ApprovalModal
        isOpen={showApprovalModal}
        approval={selectedApproval}
        onClose={() => {
          setShowApprovalModal(false);
          setSelectedApproval(null);
        }}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
};
