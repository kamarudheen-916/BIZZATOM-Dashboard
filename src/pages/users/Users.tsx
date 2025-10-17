// src/pages/users/Users.tsx
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit as EditIcon,
  Ban,
  CheckCircle,
  Trash2,
  Coins as CoinsIcon,
} from "lucide-react";
import { useUsers } from "@/hooks/useUsers";
import { usePagination } from "@/hooks/usePagination";
import { userService } from "@/api/user.service";
import {
  type User,
  type UserFilters,
  type CreateUserPayload,
  type UpdateUserPayload,
  UserStatus,
} from "@/types/user.types";
import { AddUserModal } from "@/modals/usersModals/AddUserModal";
import { EditUserModal } from "@/modals/usersModals/EditUserModal";
import { FilterModal } from "@/modals/usersModals/FilterModal";
import { AddCoinsModal } from "@/modals/usersModals/AddCoinsModal";
import { UserDetailsModal } from "@/modals/usersModals/UserDetailsModal";
import { Pagination } from "@/components/common/Pagination";
import { CanAccess } from "@/components/CanAccess"; // ✅ Import permission component
import toast from "react-hot-toast";

export const Users: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<UserFilters>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showCoinsModal, setShowCoinsModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const pagination = usePagination(10);

  const memoizedFilters = useMemo(
    () => ({
      ...filters,
      search: searchTerm,
    }),
    [filters, searchTerm]
  );

  const { users, loading, error, refetch, meta } = useUsers(
    pagination.currentPage,
    pagination.pageSize,
    memoizedFilters
  );

  const paginationProps = useMemo(
    () => ({
      currentPage: meta?.page ?? pagination.currentPage ?? 1,
      totalPages: meta?.totalPages ?? 0,
      totalItems: meta?.total ?? 0,
      pageSize: meta?.limit ?? pagination.pageSize ?? 10,
    }),
    [meta, pagination.currentPage, pagination.pageSize]
  );

  React.useEffect(() => {
    if (meta) {
      pagination.setMeta(meta);
    }
  }, [meta]);

  const handleApplyFilters = (newFilters: UserFilters) => {
    console.log("🎯 Applying filters:", newFilters);
    setFilters(newFilters);
    pagination.goToPage(1);
    refetch();
  };

  const handleAddUser = async (data: CreateUserPayload) => {
    try {
      await userService.createUser(data);
      toast.success("User created successfully!");
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create user");
      throw error;
    }
  };

  const handleEditUser = async (id: string, data: UpdateUserPayload) => {
    try {
      await userService.updateUser(id, data);
      toast.success("User updated successfully!");
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update user");
      throw error;
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      try {
        await userService.deleteUser(id);
        toast.success("User deleted successfully!");
        refetch();
      } catch (error) {
        toast.error("Failed to delete user");
      }
    }
  };

  const handleBlockUser = async (user: User) => {
    const isBlocked = user.status === UserStatus.BLOCKED;
    if (
      confirm(
        `Are you sure you want to ${isBlocked ? "unblock" : "block"} this user?`
      )
    ) {
      try {
        if (isBlocked) {
          await userService.unblockUser(user.id);
          toast.success("User unblocked successfully!");
        } else {
          await userService.blockUser(user.id);
          toast.success("User blocked successfully!");
        }
        refetch();
      } catch (error) {
        toast.error(`Failed to ${isBlocked ? "unblock" : "block"} user`);
      }
    }
  };

  const handleAddCoins = async (coins: number) => {
    if (selectedUser) {
      try {
        await userService.addCoins(selectedUser.id, coins);
        toast.success("Coins updated successfully!");
        refetch();
      } catch (error) {
        toast.error("Failed to update coins");
        throw error;
      }
    }
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const openCoinsModal = (user: User) => {
    setSelectedUser(user);
    setShowCoinsModal(true);
  };

  const openDetailsModal = (user: User) => {
    setSelectedUser(user);
    setShowDetailsModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">
            Manage all users, their wallets, and activities
          </p>
        </div>

        {/* ✅ PERMISSION: Only show "Add User" button if user has create permission */}
        <CanAccess permission="users.create">
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Add User</span>
          </button>
        </CanAccess>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        {/* Search & Filter Bar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between space-x-4">
            {/* ✅ PERMISSION: Only show search if user has search permission */}
            <CanAccess permission="users.search">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search users by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </CanAccess>

            {/* ✅ PERMISSION: Only show filter button if user has filter permission */}
            <CanAccess permission="users.filter">
              <button
                onClick={() => setShowFilterModal(true)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors"
              >
                <Filter size={20} />
                <span>Filter</span>
              </button>
            </CanAccess>
          </div>
        </div>

        {/* Loading/Error States */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
          </div>
        ) : error ? (
          <div className="p-6 text-center text-red-600">{error}</div>
        ) : (
          <>
            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-orange-50">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      No.
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      User
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      Contact
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      Status
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      Total Coins
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      Referral Code
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                      Join Date
                    </th>
                    <th className="text-center px-6 py-4 text-sm font-medium text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user: any, index) => (
                      <tr
                        key={user.id}
                        className="hover:bg-orange-50/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {(pagination.currentPage - 1) * pagination.pageSize + index + 1}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-medium">
                              {user.first_name?.[0]}
                              {user.last_name?.[0]}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {user.first_name} {user.last_name}
                              </div>
                              <div className="text-sm text-gray-500">
                                ID: {user.id.slice(0, 8)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {user.email || "N/A"}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.country_code} {user.phone_number}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                              user.status === UserStatus.ACTIVE
                                ? "bg-green-100 text-green-800"
                                : user.status === UserStatus.BLOCKED
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          <span className="text-sm text-gray-900 capitalize">
                            🪙{user.current_balance || 0}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-mono text-orange-600">
                            {user.referral_code || "N/A"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {user.created_at
                            ? new Date(user.created_at).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center space-x-2">
                            {/* ✅ PERMISSION: View Details - only show if user has permission */}
                            <CanAccess permission="users.view_details">
                              <button
                                onClick={() => openDetailsModal(user)}
                                className="p-1 text-gray-400 hover:text-orange-600 transition-colors"
                                title="View Details"
                              >
                                <Eye size={16} />
                              </button>
                            </CanAccess>

                            {/* ✅ PERMISSION: Edit - only show if user has permission */}
                            <CanAccess permission="users.edit">
                              <button
                                onClick={() => openEditModal(user)}
                                className="p-1 text-gray-400 hover:text-orange-600 transition-colors"
                                title="Edit User"
                              >
                                <EditIcon size={16} />
                              </button>
                            </CanAccess>

                            {/* ✅ PERMISSION: Manage Coins - only show if user has permission */}
                            <CanAccess permission="users.manage_coins">
                              <button
                                onClick={() => openCoinsModal(user)}
                                className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                                title="Manage Coins"
                              >
                                <CoinsIcon size={16} />
                              </button>
                            </CanAccess>

                            {/* ✅ PERMISSION: Block/Unblock - only show if user has permission */}
                            <CanAccess permission="users.block">
                              <button
                                onClick={() => handleBlockUser(user)}
                                className={`p-1 transition-colors ${
                                  user.status === UserStatus.BLOCKED
                                    ? "text-gray-400 hover:text-green-600"
                                    : "text-gray-400 hover:text-amber-600"
                                }`}
                                title={
                                  user.status === UserStatus.BLOCKED
                                    ? "Unblock"
                                    : "Block"
                                }
                              >
                                {user.status === UserStatus.BLOCKED ? (
                                  <CheckCircle size={16} />
                                ) : (
                                  <Ban size={16} />
                                )}
                              </button>
                            </CanAccess>

                            {/* ✅ PERMISSION: Delete - only show if user has permission */}
                            <CanAccess permission="users.delete">
                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                title="Delete User"
                              >
                                <Trash2 size={16} />
                              </button>
                            </CanAccess>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {paginationProps && (
              <Pagination
                currentPage={paginationProps.currentPage}
                totalPages={paginationProps.totalPages}
                totalItems={paginationProps.totalItems}
                pageSize={paginationProps.pageSize}
                onPageChange={pagination.goToPage}
                onPageSizeChange={pagination.setPageSize}
              />
            )}
          </>
        )}
      </div>

      {/* Modals - No CanAccess needed here since buttons are already protected */}
      <AddUserModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddUser}
      />

      <EditUserModal
        isOpen={showEditModal}
        user={selectedUser}
        onClose={() => {
          setShowEditModal(false);
          setSelectedUser(null);
        }}
        onSubmit={handleEditUser}
      />

      <FilterModal
        isOpen={showFilterModal}
        currentFilters={filters}
        onClose={() => setShowFilterModal(false)}
        onApply={handleApplyFilters}
      />

      <AddCoinsModal
        isOpen={showCoinsModal}
        userName={
          selectedUser
            ? `${selectedUser.first_name} ${selectedUser.last_name}`
            : ""
        }
        currentCoins={selectedUser?.current_balance || 0}
        userId={selectedUser ? selectedUser.id : ""}
        onClose={() => {
          setShowCoinsModal(false);
          setSelectedUser(null);
          refetch();
        }}
        onSubmit={handleAddCoins}
      />

      <UserDetailsModal
        isOpen={showDetailsModal}
        user={selectedUser}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedUser(null);
        }}
      />
    </div>
  );
};
