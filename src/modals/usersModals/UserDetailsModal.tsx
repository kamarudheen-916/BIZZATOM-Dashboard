import React, { useState, useEffect } from "react";
import { X, Wallet, Users, Heart, Receipt } from "lucide-react";
import type {
  User,
  WalletDetails,
  Transaction,
  ReferralInfo,
  FavoriteShop,
} from "../../types/user.types";
import { userService } from "@/api/user.service";

interface UserDetailsModalProps {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
}

export const UserDetailsModal: React.FC<UserDetailsModalProps> = ({
  isOpen,
  user,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<
    "wallet" | "transactions" | "referrals" | "favorites"
  >("wallet");
  const [wallet, setWallet] = useState<WalletDetails | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [referrals, setReferrals] = useState<ReferralInfo | null>(null);
  const [favorites, setFavorites] = useState<FavoriteShop[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && isOpen) {
      loadData();
    }
  }, [user, isOpen, activeTab]);

  const loadData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      switch (activeTab) {
        case "wallet":
          const walletData = await userService.getWalletDetails(user.id);
          setWallet(walletData);
          break;
        case "transactions":
          const txData = await userService.getUserTransactions(user.id);
          setTransactions(txData);
          break;
        case "referrals":
          const refData = await userService.getReferralInfo(user.id);
          setReferrals(refData);
          break;
        case "favorites":
          const favData = await userService.getFavoriteShops(user.id);
          setFavorites(favData);
          break;
      }
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">User Details</h2>
            <p className="text-sm text-gray-600 mt-1">
              {user.first_name} {user.last_name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="border-b border-gray-200">
          <div className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("wallet")}
              className={`py-3 border-b-2 transition-colors ${
                activeTab === "wallet"
                  ? "border-orange-600 text-orange-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Wallet size={18} />
                <span>Wallet</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("transactions")}
              className={`py-3 border-b-2 transition-colors ${
                activeTab === "transactions"
                  ? "border-orange-600 text-orange-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Receipt size={18} />
                <span>Transactions</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("referrals")}
              className={`py-3 border-b-2 transition-colors ${
                activeTab === "referrals"
                  ? "border-orange-600 text-orange-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Users size={18} />
                <span>Referrals</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("favorites")}
              className={`py-3 border-b-2 transition-colors ${
                activeTab === "favorites"
                  ? "border-orange-600 text-orange-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Heart size={18} />
                <span>Favorites</span>
              </div>
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
            </div>
          ) : (
            <>
              {activeTab === "wallet" && wallet && (
                <div className="grid grid-cols-2 gap-4">
                  {/* Current Balance */}
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                    <div className="text-sm opacity-90">Current Balance</div>
                    <div className="text-3xl font-bold mt-2">
                      {Number(wallet.current_balance ?? 0).toLocaleString()}
                    </div>
                    <div className="text-sm mt-1">Coins</div>
                  </div>

                  {/* Total Earned */}
                  <div className="bg-gray-100 rounded-xl p-6">
                    <div className="text-sm text-gray-600">Total Earned</div>
                    <div className="text-2xl font-bold text-gray-900 mt-2">
                      {Number(wallet.total_earned ?? 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Coins</div>
                  </div>

                  {/* Total Redeemed */}
                  <div className="bg-gray-100 rounded-xl p-6">
                    <div className="text-sm text-gray-600">Total Redeemed</div>
                    <div className="text-2xl font-bold text-gray-900 mt-2">
                      {Number(wallet.total_redeemed ?? 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Coins</div>
                  </div>

                  {/* Transactions Count (since there's no "balance" ₹ field) */}
                  <div className="bg-gray-100 rounded-xl p-6">
                    <div className="text-sm text-gray-600">Transactions</div>
                    <div className="text-2xl font-bold text-gray-900 mt-2">
                      {Number(
                        wallet.transactions?.length ?? 0
                      ).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Total records</div>
                  </div>
                </div>
              )}

              {activeTab === "transactions" && (
                <div className="space-y-4">
                  {/* Summary */}
                  {transactions?.length > 0 &&
                    (() => {
                      const totals = transactions.reduce(
                        (acc, t) => {
                          const isDebit =
                            String(t.transaction_type || "").toLowerCase() ===
                            "debit";
                          const pts = Number(t.points || 0);
                          if (isDebit) acc.redeemed += pts;
                          else acc.added += pts;
                          return acc;
                        },
                        { added: 0, redeemed: 0 }
                      );
                      return (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="bg-white border border-orange-200 rounded-xl p-4">
                            <div className="text-sm text-gray-600">
                              Total Added
                            </div>
                            <div className="mt-1 text-2xl font-semibold text-green-600">
                              +{totals.added}
                            </div>
                          </div>
                          <div className="bg-white border border-orange-200 rounded-xl p-4">
                            <div className="text-sm text-gray-600">
                              Total Redeemed
                            </div>
                            <div className="mt-1 text-2xl font-semibold text-red-600">
                              -{totals.redeemed}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                  {/* Table */}
                  <div className="overflow-x-auto border border-orange-200 rounded-xl">
                    {!transactions || transactions.length === 0 ? (
                      <div className="text-center py-12 text-gray-500 bg-white rounded-xl">
                        No transactions found
                      </div>
                    ) : (
                      <table className="min-w-full bg-white">
                        <thead className="bg-orange-500 text-white">
                          <tr>
                            <th className="text-left text-xs sm:text-sm font-semibold px-4 py-3">
                              Date
                            </th>
                            <th className="text-left text-xs sm:text-sm font-semibold px-4 py-3">
                              Type
                            </th>
                            <th className="text-left text-xs sm:text-sm font-semibold px-4 py-3">
                              Points
                            </th>
                            <th className="text-left text-xs sm:text-sm font-semibold px-4 py-3">
                              Source
                            </th>
                            <th className="text-left text-xs sm:text-sm font-semibold px-4 py-3">
                              Expiry
                            </th>
                            <th className="text-left text-xs sm:text-sm font-semibold px-4 py-3">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.map((tx) => {
                            const isDebit =
                              String(
                                tx.transaction_type || ""
                              ).toLowerCase() === "debit";
                            const pts = Number(tx.points || 0);
                            const pointsDisplay = `${
                              isDebit ? "-" : "+"
                            }${pts}`;

                            const created = tx.created_at
                              ? new Date(tx.created_at).toLocaleString(
                                  "en-IN",
                                  {
                                    timeZone: "Asia/Kolkata",
                                    year: "numeric",
                                    month: "short",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )
                              : "-";

                            const hasExpiry = !!tx.expiry_date;
                            const expiryDate = hasExpiry
                              ? new Date(tx.expiry_date).toLocaleString(
                                  "en-IN",
                                  {
                                    timeZone: "Asia/Kolkata",
                                    year: "numeric",
                                    month: "short",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )
                              : "No expiry";

                            const isExpired =
                              Boolean(tx.is_expired) ||
                              (hasExpiry &&
                                new Date(tx.expiry_date).getTime() <
                                  Date.now());

                            return (
                              <tr
                                key={tx.id}
                                className="border-b last:border-b-0 border-orange-100"
                              >
                                <td className="px-4 py-3 text-sm text-gray-700">
                                  {created}
                                </td>

                                <td className="px-4 py-3">
                                  <span
                                    className={`text-xs px-2 py-1 rounded-full border ${
                                      isDebit
                                        ? "bg-red-50 text-red-700 border-red-200"
                                        : "bg-green-50 text-green-700 border-green-200"
                                    }`}
                                  >
                                    {isDebit ? "Redeemed" : "Added"}
                                  </span>
                                  <div className="text-[11px] text-gray-500 mt-1">
                                    {tx.type?.replaceAll("_", " ") || "-"}
                                  </div>
                                </td>

                                <td
                                  className={`px-4 py-3 font-semibold ${
                                    isDebit ? "text-red-600" : "text-green-600"
                                  }`}
                                >
                                  {pointsDisplay}
                                </td>

                                <td className="px-4 py-3 text-sm text-gray-700">
                                  {tx.name || "-"}
                                </td>

                                <td
                                  className={`px-4 py-3 text-sm ${
                                    isExpired
                                      ? "text-red-600 font-medium"
                                      : "text-gray-700"
                                  }`}
                                >
                                  {expiryDate}
                                </td>

                                <td className="px-4 py-3">
                                  <span
                                    className={`text-xs px-2 py-1 rounded-full border ${
                                      isExpired
                                        ? "bg-red-50 text-red-700 border-red-200"
                                        : "bg-orange-50 text-orange-700 border-orange-200"
                                    }`}
                                  >
                                    {isExpired ? "Expired" : "Active"}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "referrals" && referrals && (
                <div>
                  <div className="bg-orange-50 rounded-lg p-4 mb-6">
                    <div className="text-sm text-gray-600">Referral Code</div>
                    <div className="text-2xl font-bold text-orange-600 mt-1">
                      {referrals.referral_code}
                    </div>
                    <div className="text-sm text-gray-600 mt-2">
                      Total Referrals:{" "}
                      <span className="font-medium text-gray-900">
                        {referrals.total_referrals}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {referrals.referred_users.map((refUser) => (
                      <div
                        key={refUser.id}
                        className="border border-gray-200 rounded-lg p-4 flex items-center justify-between"
                      >
                        <div>
                          <div className="font-medium text-gray-900">
                            {refUser.first_name} {refUser.last_name}
                          </div>
                          <div className="text-sm text-gray-600">
                            {refUser.phone_number}
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          Joined{" "}
                          {new Date(
                            refUser.created_at || ""
                          ).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "favorites" && (
                <div className="space-y-3">
                  {favorites.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      No favorite shops
                    </div>
                  ) : (
                    favorites.map((shop) => (
                      <div
                        key={shop.id}
                        className="border border-gray-200 rounded-lg p-4 flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-3">
                          {shop.shop_logo && (
                            <img
                              src={shop.shop_logo}
                              alt={shop.shop_name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          )}
                          <div>
                            <div className="font-medium text-gray-900">
                              {shop.shop_name}
                            </div>
                            <div className="text-xs text-gray-500">
                              Added{" "}
                              {new Date(shop.added_at).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            userService.removeFavoriteShop(
                              user.id,
                              shop.shop_id
                            )
                          }
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
