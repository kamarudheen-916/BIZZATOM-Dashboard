import React, { useEffect, useState } from "react";
import {
  X,
  Coins,
  TrendingUp,
  TrendingDown,
  Calendar,
  Tag,
} from "lucide-react";
import { AxiosError, isAxiosError } from "axios";
import { toast } from "react-hot-toast";
import { http } from "@/api/client";

interface Transaction {
  id: string;
  user_id: string;
  transaction_type: "credit" | "debit";
  transaction_id: string | null;
  points: number;
  expiry_date: string | null;
  is_expired: boolean;
  name: string;
  type: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface WalletData {
  wallet: {
    id: string;
    user_id: string;
    current_balance: number;
    total_earned: number;
    total_redeemed: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
  };
  transactions: Transaction[];
}

interface AddCoinsModalProps {
  isOpen: boolean;
  userName: string;
  currentCoins: number;
  onClose: () => void;
  onSubmit: (coins: number) => Promise<void>;
  userId: string;
}

export const AddCoinsModal: React.FC<AddCoinsModalProps> = ({
  isOpen,
  userName,
  userId,
  currentCoins,
  onClose,
  onSubmit,
}) => {
  const [coins, setCoins] = useState<string>("");
  const [expiry_in_days, setExpairyInDays] = useState<number>(30);
  const [actionType, setActionType] = useState<"add" | "deduct">("add"); // ✅ New state
  const [walletData, setWalletData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFetchingData(true);
      http
        .get<WalletData>("/v1/admin/wallet/user/" + userId)
        .then((response) => {
          setWalletData(response.data);
        })
        .catch((error) => {
          console.error("Error fetching user wallet data:", error);
          toast.error("Failed to fetch wallet data");
        })
        .finally(() => {
          setFetchingData(false);
        });
    }
  }, [isOpen, userId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const coinsNum = parseInt(coins);

    if (isNaN(coinsNum) || coinsNum <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    // ✅ Validate deduction doesn't exceed balance
    if (actionType === "deduct" && walletData && coinsNum > walletData.wallet.current_balance) {
      setError(`Cannot deduct ${coinsNum} coins. Current balance: ${walletData.wallet.current_balance}`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (actionType === "add") {
        // ✅ Add coins
        await http.post("/v1/admin/wallet/add-coins", {
          userId: userId,
          points: coinsNum,
          type: "manual_adjustment",
          name: "super admin",
          expiryDate: expiry_in_days,
        });
        toast.success(`${coinsNum} coins added successfully!`);
      } else {
        // ✅ Deduct coins
        await http.post("/v1/admin/wallet/deduct-coins", {
          userId: userId,
          points: coinsNum,
          name: "super admin",
          type: "manual_adjustment",
        });
        toast.success(`${coinsNum} coins deducted successfully!`);
      }

      setCoins("");
      onClose();
    } catch (err: unknown) {
      console.error(`Error ${actionType === "add" ? "adding" : "deducting"} coins:`, err);

      let message = `Failed to ${actionType} coins`;

      if (isAxiosError(err)) {
        const data = (err as AxiosError<{ message?: string }>).response?.data;
        message = data?.message ?? err.message ?? message;
      } else if (err instanceof Error) {
        message = err.message || message;
      }

      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatTransactionType = (type: string) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getTransactionTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      signup_bonus: "bg-green-100 text-green-800",
      referral_bonus: "bg-blue-100 text-blue-800",
      purchase_earned: "bg-purple-100 text-purple-800",
      points_redeemed: "bg-red-100 text-red-800",
      manual_adjustment: "bg-orange-100 text-orange-800",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Coin Management</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Wallet Summary */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">User</span>
              <span className="font-medium text-gray-900">{userName}</span>
            </div>

            {fetchingData ? (
              <div className="text-center py-2">
                <span className="text-sm text-gray-500">
                  Loading wallet data...
                </span>
              </div>
            ) : walletData ? (
              <>
                <div className="grid grid-cols-3 gap-4 mt-3">
                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">
                      Current Balance
                    </div>
                    <div className="flex items-center space-x-1">
                      <Coins size={16} className="text-orange-600" />
                      <span className="font-bold text-gray-900">
                        {walletData.wallet.current_balance.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">
                      Total Earned
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp size={16} className="text-green-600" />
                      <span className="font-bold text-gray-900">
                        {walletData.wallet.total_earned.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">
                      Total Redeemed
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingDown size={16} className="text-red-600" />
                      <span className="font-bold text-gray-900">
                        {walletData.wallet.total_redeemed.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </div>

          {/* ✅ Action Type Selector */}
          <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setActionType("add");
                setError(null);
              }}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                actionType === "add"
                  ? "bg-green-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <TrendingUp size={16} />
                <span>Add Coins</span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => {
                setActionType("deduct");
                setError(null);
              }}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                actionType === "deduct"
                  ? "bg-red-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <TrendingDown size={16} />
                <span>Deduct Coins</span>
              </div>
            </button>
          </div>

          {/* Add/Deduct Coins Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Coins */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {actionType === "add" ? "Coins to Add" : "Coins to Deduct"}
                </label>
                <input
                  type="number"
                  value={coins}
                  onChange={(e) => setCoins(e.target.value)}
                  min="1"
                  max={actionType === "deduct" ? walletData?.wallet.current_balance : undefined}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter amount"
                />
              </div>

              {/* ✅ Expiry in days - Only for Add */}
              {actionType === "add" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry in Days
                  </label>
                  <input
                    type="number"
                    value={expiry_in_days}
                    onChange={(e) => setExpairyInDays(Number(e.target.value))}
                    min="1"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="Enter days"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !coins || parseInt(coins) <= 0}
              className={`w-full px-6 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 font-medium ${
                actionType === "add"
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
            >
              {actionType === "add" ? (
                <TrendingUp size={18} />
              ) : (
                <TrendingDown size={18} />
              )}
              <span>
                {loading
                  ? actionType === "add"
                    ? "Adding..."
                    : "Deducting..."
                  : actionType === "add"
                  ? "Add Coins"
                  : "Deduct Coins"}
              </span>
            </button>
          </form>

          {/* Transaction History */}
          {walletData && walletData.transactions.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                <Tag size={16} className="mr-2" />
                Transaction History ({walletData.transactions.length})
              </h3>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {walletData.transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="bg-gray-50 rounded-lg p-3 border border-gray-200 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {transaction.transaction_type === "credit" ? (
                            <TrendingUp size={16} className="text-green-600" />
                          ) : (
                            <TrendingDown size={16} className="text-red-600" />
                          )}
                          <span className="font-medium text-gray-900">
                            {transaction.name}
                          </span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${getTransactionTypeColor(
                              transaction.type
                            )}`}
                          >
                            {formatTransactionType(transaction.type)}
                          </span>
                        </div>

                        <div className="flex items-center text-xs text-gray-500 space-x-3 ml-6">
                          <span className="flex items-center">
                            <Calendar size={12} className="mr-1" />
                            {formatDate(transaction.created_at)}
                          </span>
                          {transaction.expiry_date && (
                            <span
                              className={`${
                                transaction.is_expired
                                  ? "text-red-600"
                                  : "text-amber-600"
                              }`}
                            >
                              {transaction.is_expired
                                ? "Expired"
                                : `Expires: ${formatDate(
                                    transaction.expiry_date
                                  )}`}
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        className={`text-right ${
                          transaction.transaction_type === "credit"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        <div className="font-bold">
                          {transaction.transaction_type === "credit"
                            ? "+"
                            : "-"}
                          {transaction.points.toLocaleString()}
                        </div>
                        <div className="text-xs">coins</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {walletData && walletData.transactions.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Coins size={48} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No transaction history yet</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end space-x-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
