import React, { useState } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';
import type { ApprovalHistory } from '@/types/approval.types';
import { ApprovalStatus } from '@/types/enums';
import { formatUTCDateTime } from '@/utils/dateUtils';

interface ApprovalModalProps {
  isOpen: boolean;
  approval: ApprovalHistory | null;
  onClose: () => void;
  onApprove: (approvalId: string, adminComment?: string) => Promise<void>;
  onReject: (approvalId: string, adminComment: string) => Promise<void>;
}

export const ApprovalModal: React.FC<ApprovalModalProps> = ({
  isOpen,
  approval,
  onClose,
  onApprove,
  onReject,
}) => {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);
  const [adminComment, setAdminComment] = useState('');

  const handleApprove = async () => {
    if (!approval) return;

    setAction('approve');
    setLoading(true);

    try {
      await onApprove(approval.id, adminComment || undefined);
      onClose();
    } catch (error) {
      console.error('Failed to approve:', error);
    } finally {
      setLoading(false);
      setAction(null);
    }
  };

  const handleReject = async () => {
    if (!approval || !adminComment.trim()) {
      alert('Please provide a rejection reason');
      return;
    }

    setAction('reject');
    setLoading(true);

    try {
      await onReject(approval.id, adminComment);
      onClose();
    } catch (error) {
      console.error('Failed to reject:', error);
    } finally {
      setLoading(false);
      setAction(null);
    }
  };

  if (!isOpen || !approval) return null;

  const snapshot = approval.data_snapshot || {};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Review Approval Request</h2>
            <p className="text-sm text-gray-600 mt-1">
              Type: <span className="font-medium capitalize">{approval.data_type}</span>
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Status Badge */}
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 text-sm font-semibold rounded-full ${approval.status === ApprovalStatus.PENDING ? 'bg-yellow-100 text-yellow-800' :
                approval.status === ApprovalStatus.APPROVED ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                {approval.status}
              </span>
              <span className="text-sm text-gray-600">
                Created {formatUTCDateTime(approval.created_at)}
              </span>
            </div>

            {/* Data Snapshot */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Request Details</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                {Object.entries(snapshot).map(([key, value]) => {
                  // Check if this is a date field
                  const isDateField = ['valid_from', 'valid_until', 'created_at', 'updated_at'].includes(key);

                  // Format the value
                  let displayValue: string;
                  if (typeof value === 'object') {
                    displayValue = JSON.stringify(value, null, 2);
                  } else if (isDateField && value && typeof value === 'string') {
                    // Format date fields in IST
                    displayValue = formatUTCDateTime(value);
                  } else {
                    displayValue = String(value);
                  }

                  return (
                    <div key={key} className="grid grid-cols-3 gap-4">
                      <div className="text-sm font-medium text-gray-700 capitalize">
                        {key.replace(/_/g, ' ')}:
                      </div>
                      <div className="col-span-2 text-sm text-gray-900">
                        {displayValue}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Image Preview if exists */}
            {snapshot.image_url && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Image Preview</h3>
                <img
                  src={snapshot.image_url as string}
                  alt="Preview"
                  className="w-full max-w-md rounded-lg border border-gray-200"
                />
              </div>
            )}

            {/* Previous Admin Comment (if already reviewed) */}
            {approval.admin_comment && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Previous Admin Comment</h3>
                <p className="text-sm text-blue-800">{approval.admin_comment}</p>
              </div>
            )}

            {/* Admin Comment Input (for pending approvals) */}
            {approval.status === ApprovalStatus.PENDING && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Comment {action === 'reject' && <span className="text-red-500">*</span>}
                </label>
                <textarea
                  value={adminComment}
                  onChange={(e) => setAdminComment(e.target.value)}
                  rows={4}
                  placeholder={action === 'reject' ? 'Please provide a reason for rejection...' : 'Optional comment...'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            )}

            {/* Request Info */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-900 mb-3">Additional Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Request ID</p>
                  <p className="font-mono text-xs text-gray-900">{approval.id}</p>
                </div>
                <div>
                  <p className="text-gray-600">Data ID</p>
                  <p className="font-mono text-xs text-gray-900">{approval.data_id || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-600">Requested By</p>
                  <p className="font-mono text-xs text-gray-900">{approval.requested_by || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-600">Reviewed By</p>
                  <p className="font-mono text-xs text-gray-900">{approval.reviewed_by || 'Not reviewed'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Close
          </button>

          {approval.status === ApprovalStatus.PENDING && (
            <>
              <button
                onClick={handleReject}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                <XCircle size={18} />
                {loading && action === 'reject' ? 'Rejecting...' : 'Reject'}
              </button>
              <button
                onClick={handleApprove}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <CheckCircle size={18} />
                {loading && action === 'approve' ? 'Approving...' : 'Approve'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
