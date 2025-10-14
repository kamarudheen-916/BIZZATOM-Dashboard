import React, { useState } from 'react';
import { Plus, Minus, History, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { useVendorWallet } from '@/hooks/useVendorWallet';
import { ManageCoinsModal } from '@/modals/vendorModals/ManageCoinsModal';

interface WalletTabProps {
  vendorId: string;
  vendorName: string;
}

export const WalletTab: React.FC<WalletTabProps> = ({ vendorId, vendorName }) => {
  const { wallet, loading, error, refetch } = useVendorWallet(vendorId);
  const [showCoinsModal, setShowCoinsModal] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">⚠️ {error}</p>
        <p className="text-sm text-yellow-700 mt-1">
          Backend wallet endpoints may not be implemented yet.
        </p>
      </div>
    );
  }

  const transactions = wallet?.transactions || [];

  return (
    <div className="space-y-6">
      {/* Wallet Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-1">Current Balance</p>
          <p className="text-3xl font-bold">{wallet?.current_balance || 0}</p>
          <p className="text-xs opacity-75 mt-2">coins</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-1">Total Earned</p>
          <p className="text-3xl font-bold">{wallet?.total_earned || 0}</p>
          <p className="text-xs opacity-75 mt-2">coins</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <p className="text-sm opacity-90 mb-1">Total Redeemed</p>
          <p className="text-3xl font-bold">{wallet?.total_redeemed || 0}</p>
          <p className="text-xs opacity-75 mt-2">coins</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowCoinsModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Plus size={18} />
         Manage Coins 
         <Minus size={18} />
        </button>
        {/* <button
          onClick={() => setShowCoinsModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <Minus size={18} />
          Deduct Coins
        </button> */}
        <button
          onClick={() => setShowTransactions(!showTransactions)}
          className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
            showTransactions
              ? 'border-orange-600 bg-orange-50 text-orange-600'
              : 'border-gray-300 hover:bg-gray-50'
          }`}
        >
          <History size={18} />
          Transaction History
          {transactions.length > 0 && (
            <span className="ml-1 px-2 py-0.5 bg-orange-600 text-white text-xs rounded-full">
              {transactions.length}
            </span>
          )}
        </button>
      </div>

      {/* Transaction History */}
      {showTransactions && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <History size={18} />
              Transaction History
            </h4>
          </div>

          {transactions.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <History size={48} className="mx-auto mb-3 opacity-30" />
              <p className="text-lg">No transactions yet</p>
              <p className="text-sm mt-1">Transaction history will appear here</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {transactions.map((transaction: any) => (
                <div key={transaction.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    {/* Left: Transaction Details */}
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className={`p-2 rounded-lg ${
                        transaction.transaction_type === 'credit'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.transaction_type === 'credit' ? (
                          <TrendingUp size={20} />
                        ) : (
                          <TrendingDown size={20} />
                        )}
                      </div>

                      {/* Details */}
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-semibold text-gray-900 capitalize">
                            {transaction.type.replace(/_/g, ' ')}
                          </h5>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            transaction.transaction_type === 'credit'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {transaction.transaction_type}
                          </span>
                        </div>

                        {transaction.name && (
                          <p className="text-sm text-gray-600 mt-1">{transaction.name}</p>
                        )}

                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(transaction.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>

                          {transaction.expiry_date && !transaction.is_expired && (
                            <span className="text-yellow-600">
                              Expires: {new Date(transaction.expiry_date).toLocaleDateString()}
                            </span>
                          )}

                          {transaction.is_expired && (
                            <span className="text-red-600">Expired</span>
                          )}
                        </div>

                        {transaction.transaction_id && (
                          <p className="text-xs text-gray-400 mt-1 font-mono">
                            ID: {transaction.transaction_id}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right: Points */}
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${
                        transaction.transaction_type === 'credit'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}>
                        {transaction.transaction_type === 'credit' ? '+' : '-'}
                        {transaction.points}
                      </p>
                      <p className="text-xs text-gray-500">coins</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Wallet Information */}
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Wallet Information</h4>
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Wallet ID:</span>
            <span className="font-mono text-sm text-gray-900">{wallet?.id?.slice(0, 8) || 'N/A'}...</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Transactions:</span>
            <span className="font-medium text-gray-900">{transactions.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Created:</span>
            <span className="font-medium text-gray-900">
              {wallet?.created_at ? new Date(wallet.created_at).toLocaleDateString() : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Last Updated:</span>
            <span className="font-medium text-gray-900">
              {wallet?.updated_at ? new Date(wallet.updated_at).toLocaleDateString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Manage Coins Modal */}
      {wallet && (
        <ManageCoinsModal
          isOpen={showCoinsModal}
          vendorName={vendorName}
          currentBalance={wallet.current_balance}
          vendorId={vendorId}
          onClose={() => {
            setShowCoinsModal(false);
            refetch();
          }}
        />
      )}
    </div>
  );
};
