import React, { useState } from 'react';
import { X, Phone, MapPin, Calendar, User, CheckCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

interface Lead {
  id: string;
  customer_name: string;
  mobile: string;
  country_code: string;
  place?: string;
  ward?: string;
  taluk?: string;
  city?: string;
  district?: string;
  pincode?: string;
  age?: string;
  status: string;
  remark?: string;
  last_called_at?: string;
  next_follow_up?: string;
  assigned_to?: string;
  registration_date?: string;
}

interface Props {
  lead: Lead;
  onClose: () => void;
  onStatusChange: (leadId: string, data: any) => Promise<void>;
}

const statusOptions = [
  { value: 'new', label: 'New', color: 'bg-blue-100 text-blue-800' },
  { value: 'called', label: 'Called', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'interested', label: 'Interested', color: 'bg-green-100 text-green-800' },
  { value: 'not_interested', label: 'Not Interested', color: 'bg-red-100 text-red-800' },
  { value: 'callback_requested', label: 'Callback Requested', color: 'bg-purple-100 text-purple-800' },
  { value: 'converted', label: 'Converted', color: 'bg-emerald-100 text-emerald-800' },
  { value: 'closed', label: 'Closed', color: 'bg-gray-100 text-gray-800' },
];

const callOutcomes = [
  { value: 'answered', label: 'Answered' },
  { value: 'no_answer', label: 'No Answer' },
  { value: 'busy', label: 'Busy' },
  { value: 'invalid', label: 'Invalid Number' },
];

export const LeadDetailsModal: React.FC<Props> = ({ lead, onClose, onStatusChange }) => {
  const [newStatus, setNewStatus] = useState(lead.status);
  const [callOutcome, setCallOutcome] = useState('');
  const [callDuration, setCallDuration] = useState('');
  const [remark, setRemark] = useState(lead.remark || '');
  const [nextFollowUp, setNextFollowUp] = useState(lead.next_follow_up || '');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleStatusUpdate = async () => {
    setLoading(true);
    try {
      await onStatusChange(lead.id, {
        status: newStatus,
        call_outcome: callOutcome,
        call_duration: callDuration,
        remark,
        next_follow_up: nextFollowUp ? new Date(nextFollowUp).toISOString() : undefined,
      });
      setSuccessMessage('Lead updated successfully!');
      setTimeout(() => onClose(), 2000);
    } catch (error) {
      console.error('Failed to update lead:', error);
    } finally {
      setLoading(false);
    }
  };

  const currentStatusOption = statusOptions.find((s) => s.value === lead.status);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">Lead Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Success Message */}
          {successMessage && (
            <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600">Name</label>
                <div className="flex items-center gap-2 mt-1">
                  <User className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-gray-900">{lead.customer_name}</p>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Mobile</label>
                <div className="flex items-center gap-2 mt-1">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-gray-900">
                    {lead.country_code} {lead.mobile}
                  </p>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Age</label>
                <p className="text-sm text-gray-900 mt-1">{lead.age || '-'} years</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Registration Date</label>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-gray-900">
                    {lead.registration_date
                      ? format(new Date(lead.registration_date), 'MMM dd, yyyy')
                      : '-'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase">Address</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600">Place</label>
                <p className="text-sm text-gray-900 mt-1">{lead.place || '-'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Ward</label>
                <p className="text-sm text-gray-900 mt-1">{lead.ward || '-'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Taluk</label>
                <p className="text-sm text-gray-900 mt-1">{lead.taluk || '-'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">City</label>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-gray-900">{lead.city || '-'}</p>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">District</label>
                <p className="text-sm text-gray-900 mt-1">{lead.district || '-'}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600">Pincode</label>
                <p className="text-sm text-gray-900 mt-1">{lead.pincode || '-'}</p>
              </div>
            </div>
          </div>

          {/* Current Status */}
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="text-xs font-medium text-gray-600">Current Status</label>
              <p className="text-sm mt-1">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${currentStatusOption?.color}`}>
                  {currentStatusOption?.label}
                </span>
              </p>
            </div>
            {lead.last_called_at && (
              <div>
                <label className="text-xs font-medium text-gray-600">Last Called</label>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <p className="text-sm text-gray-900">
                    {format(new Date(lead.last_called_at), 'MMM dd, yyyy HH:mm')}
                  </p>
                </div>
              </div>
            )}
            {lead.remark && (
              <div>
                <label className="text-xs font-medium text-gray-600">Remark</label>
                <p className="text-sm text-gray-900 mt-1">{lead.remark}</p>
              </div>
            )}
          </div>

          {/* Update Status Section */}
          <div className="space-y-4 border-t border-gray-200 pt-6">
            <h3 className="text-sm font-semibold text-gray-900 uppercase">Update Status</h3>

            {/* New Status */}
            <div>
              <label className="text-xs font-medium text-gray-600">New Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Call Outcome (if changing to "called") */}
            {(newStatus === 'called' || newStatus === 'interested' || newStatus === 'not_interested') && (
              <>
                <div>
                  <label className="text-xs font-medium text-gray-600">Call Outcome</label>
                  <select
                    value={callOutcome}
                    onChange={(e) => setCallOutcome(e.target.value)}
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="">Select call outcome...</option>
                    {callOutcomes.map((outcome) => (
                      <option key={outcome.value} value={outcome.value}>
                        {outcome.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-gray-600">Call Duration (optional)</label>
                  <input
                    type="text"
                    value={callDuration}
                    onChange={(e) => setCallDuration(e.target.value)}
                    placeholder="e.g., 5m 30s"
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </>
            )}

            {/* Remark */}
            <div>
              <label className="text-xs font-medium text-gray-600">Remark</label>
              <textarea
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="Add any notes or remarks..."
                rows={3}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>

            {/* Next Follow-up */}
            <div>
              <label className="text-xs font-medium text-gray-600">Next Follow-up (optional)</label>
              <input
                type="datetime-local"
                value={nextFollowUp}
                onChange={(e) => setNextFollowUp(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50 sticky bottom-0">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleStatusUpdate}
            disabled={loading}
            className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Updating...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Update Status
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
