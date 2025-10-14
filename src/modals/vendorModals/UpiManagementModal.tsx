import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useAccountDetails } from '@/hooks/useAccountDetails';
import { accountDetailsService } from '@/api/account-details.service';
import type { CreateAccountDetailPayload } from '@/types/account-details.types';

interface UpiManagementModalProps {
  isOpen: boolean;
  vendorId: string;
  onClose: () => void;
}

export const UpiManagementModal: React.FC<UpiManagementModalProps> = ({
  isOpen,
  vendorId,
  onClose,
}) => {
  const { accountDetails, loading, refetch } = useAccountDetails(vendorId);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<CreateAccountDetailPayload>({
    upi_id: '',
    account_holder_name: '',
    user_id: vendorId,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddUpi = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await accountDetailsService.createAccountDetail(formData);
      setFormData({ upi_id: '', account_holder_name: '', user_id: vendorId });
      setShowAddForm(false);
      refetch();
    } catch (error) {
      console.error('Failed to add UPI:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this UPI ID?')) {
      try {
        await accountDetailsService.deleteAccountDetail(id);
        refetch();
      } catch (error) {
        console.error('Failed to delete UPI:', error);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Manage UPI IDs</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-4">
            {/* Add Button */}
            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-600 hover:bg-orange-50 transition-colors"
              >
                <Plus size={20} className="text-orange-600" />
                <span className="text-orange-600 font-medium">Add New UPI ID</span>
              </button>
            )}

            {/* Add Form */}
            {showAddForm && (
              <form onSubmit={handleAddUpi} className="border border-orange-200 bg-orange-50 rounded-lg p-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    UPI ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="upi_id"
                    value={formData.upi_id}
                    onChange={handleChange}
                    required
                    placeholder="example@upi"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Account Holder Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="account_holder_name"
                    value={formData.account_holder_name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false);
                      setFormData({ upi_id: '', account_holder_name: '', user_id: vendorId });
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
                  >
                    {submitting ? 'Adding...' : 'Add UPI'}
                  </button>
                </div>
              </form>
            )}

            {/* UPI List */}
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              </div>
            ) : accountDetails?.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No UPI IDs added yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {accountDetails?.map(account => (
                  <div
                    key={account.id}
                    className="border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{account.upi_id}</p>
                      <p className="text-sm text-gray-600">{account.account_holder_name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Added on {new Date(account.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(account.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
