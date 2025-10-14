import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { vendorService } from '@/api/vendor.service';

interface ManageCoinsModalProps {
  isOpen: boolean;
  vendorName: string;
  currentBalance: number;
  vendorId: string;
  onClose: () => void;
}

export const ManageCoinsModal: React.FC<ManageCoinsModalProps> = ({
  isOpen,
  vendorName,
  currentBalance,
  vendorId,
  onClose,
}) => {
  const [actionType, setActionType] = useState<'add' | 'deduct'>('add');
  const [coins, setCoins] = useState<number>(0);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (coins <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (actionType === 'add') {
        await vendorService.addCoins(vendorId, coins, reason);
      } else {
        await vendorService.deductCoins(vendorId, coins, reason);
      }
      
      onClose();
      setCoins(0);
      setReason('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update coins');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const newBalance = actionType === 'add' ? currentBalance + coins : currentBalance - coins;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Manage Coins</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Vendor Info - Compact */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-600">Vendor</p>
                <p className="font-semibold text-gray-900">{vendorName}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">Current Balance</p>
                <p className="text-xl font-bold text-orange-600">{currentBalance} coins</p>
              </div>
            </div>
          </div>

          {/* Action Type - Compact */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setActionType('add')}
              className={`flex items-center justify-center gap-1 px-3 py-2 rounded-lg border-2 transition-all ${
                actionType === 'add'
                  ? 'border-orange-600 bg-orange-50 text-orange-600'
                  : 'border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
            >
              <Plus size={16} />
              <span className="text-sm font-medium">Add Coins</span>
            </button>
            <button
              type="button"
              onClick={() => setActionType('deduct')}
              className={`flex items-center justify-center gap-1 px-3 py-2 rounded-lg border-2 transition-all ${
                actionType === 'deduct'
                  ? 'border-red-600 bg-red-50 text-red-600'
                  : 'border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
            >
              <Minus size={16} />
              <span className="text-sm font-medium">Deduct Coins</span>
            </button>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={coins || ''}
              onChange={(e) => setCoins(parseInt(e.target.value) || 0)}
              min="1"
              required
              placeholder="Enter amount"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          {/* Reason Input - Compact */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason (Optional)</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={2}
              placeholder="Enter reason for this transaction..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Preview - Compact */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Current Balance:</span>
              <span className="font-medium">{currentBalance} coins</span>
            </div>
            <div className="flex justify-between items-center text-sm mt-1">
              <span className="text-gray-600">{actionType === 'add' ? 'Adding:' : 'Deducting:'}</span>
              <span className={`font-medium ${actionType === 'add' ? 'text-green-600' : 'text-red-600'}`}>
                {actionType === 'add' ? '+' : '-'}{coins} coins
              </span>
            </div>
            <div className="border-t border-gray-300 mt-2 pt-2 flex justify-between items-center">
              <span className="text-sm font-medium text-gray-900">New Balance:</span>
              <span className="text-lg font-bold text-orange-600">{newBalance} coins</span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-2">
              <p className="text-xs text-red-600">{error}</p>
            </div>
          )}

          {/* Warning for negative balance */}
          {actionType === 'deduct' && coins > currentBalance && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2">
              <p className="text-xs text-yellow-800">⚠️ This will result in negative balance</p>
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-3 flex justify-end gap-2 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || coins <= 0}
            className={`px-5 py-2 rounded-lg text-white transition-colors disabled:opacity-50 text-sm ${
              actionType === 'add'
                ? 'bg-orange-600 hover:bg-orange-700'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {loading ? 'Processing...' : actionType === 'add' ? 'Add Coins' : 'Deduct Coins'}
          </button>
        </div>
      </div>
    </div>
  );
};
