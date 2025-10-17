// frontend/src/pages/Admins.tsx
import React, { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Shield,
  Edit,
  Trash2,
  Ban,
  Crown,
  CheckCircle,
  RotateCcw,
} from "lucide-react";
import { useAdmins } from "@/hooks/useAdmins";
import { useRoles } from "@/hooks/useRoles";
import { adminService } from "@/api/admin.service";
import { AddEditAdminModal } from "@/modals/adminModals/AddEditAdminModal";
import { CanAccess } from "@/components/CanAccess"; // ✅ Import permission component
import toast from "react-hot-toast";
import type {
  Admin,
  CreateAdminPayload,
  UpdateAdminPayload,
} from "@/types/admin.types";

export const Admins: React.FC = () => {
  const { admins, loading, error, refetch } = useAdmins();
  const { roles } = useRoles();

  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);

  // Filter and search admins
  const filteredAdmins = useMemo(() => {
    return admins.filter((admin) => {
      const matchesSearch =
        admin.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRole = roleFilter === "all" || admin.role === roleFilter;
      const matchesStatus =
        statusFilter === "all" || admin.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [admins, searchTerm, roleFilter, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const superAdmins = admins.filter((a) => a.role === "super_admin").length;
    const regularAdmins = admins.filter((a) => a.role === "admin").length;
    const activeToday = admins.filter((a) => {
      if (!a.last_login) return false;
      const today = new Date().toDateString();
      return new Date(a.last_login).toDateString() === today;
    }).length;

    return { superAdmins, regularAdmins, activeToday, total: admins.length };
  }, [admins]);

  const handleAddAdmin = () => {
    setSelectedAdmin(null);
    setShowAddEditModal(true);
  };

  const handleEditAdmin = (admin: Admin) => {
    setSelectedAdmin(admin);
    setShowAddEditModal(true);
  };

  const handleSubmitAdmin = async (
    data: CreateAdminPayload | UpdateAdminPayload
  ) => {
    try {
      if (selectedAdmin) {
        await adminService.updateAdmin(
          selectedAdmin.id,
          data as UpdateAdminPayload
        );
        toast.success("Admin updated successfully!");
      } else {
        await adminService.createAdmin(data as CreateAdminPayload);
        toast.success("Admin created successfully!");
      }
      refetch();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          `Failed to ${selectedAdmin ? "update" : "create"} admin`
      );
      throw error;
    }
  };

  const handleBlockAdmin = async (admin: Admin) => {
    const action = admin.status === "blocked" ? "unblock" : "block";
    if (
      confirm(
        `Are you sure you want to ${action} ${admin.first_name} ${admin.last_name}?`
      )
    ) {
      try {
        await adminService.blockAdmin(admin.id);
        toast.success(`Admin ${action}ed successfully!`);
        refetch();
      } catch (error) {
        toast.error(`Failed to ${action} admin`);
      }
    }
  };

  const handleDeleteAdmin = async (admin: Admin) => {
    if (admin.role === "super_admin") {
      toast.error("Cannot delete Super Admin");
      return;
    }

    if (
      confirm(
        `Are you sure you want to delete ${admin.first_name} ${admin.last_name}? This can be undone.`
      )
    ) {
      try {
        await adminService.softDeleteAdmin(admin.id);
        toast.success("Admin deleted successfully!");
        refetch();
      } catch (error) {
        toast.error("Failed to delete admin");
      }
    }
  };

  const handleRestoreAdmin = async (admin: Admin) => {
    try {
      await adminService.restoreAdmin(admin.id);
      toast.success("Admin restored successfully!");
      refetch();
    } catch (error) {
      toast.error("Failed to restore admin");
    }
  };

  const getRoleColor = (role: string) => {
    return role === "super_admin"
      ? "bg-orange-100 text-orange-800"
      : "bg-amber-100 text-amber-800";
  };

  const getRoleIcon = (role: string) => {
    return role === "super_admin" ? Crown : Shield;
  };

  const getRoleName = (admin: Admin) => {
    if (admin.role === "super_admin") return "Super Admin";
    if (admin.role_id) {
      const role = roles.find((r) => r.id === admin.role_id);
      return role ? role.name : "Admin";
    }
    return "Admin";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 py-12">
        <p>{error}</p>
        <button
          onClick={refetch}
          className="mt-4 text-orange-600 hover:text-orange-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Management</h1>
          <p className="text-gray-600 mt-1">
            Manage admin users, roles, and permissions
          </p>
        </div>

        {/* ✅ PERMISSION: Only show "Add Admin" button if user has create permission */}
        <CanAccess permission="admins.create">
          <button
            onClick={handleAddAdmin}
            className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Add Admin</span>
          </button>
        </CanAccess>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Crown className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {stats.superAdmins}
              </div>
              <div className="text-sm text-gray-600">Super Admins</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Shield className="text-amber-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {stats.regularAdmins}
              </div>
              <div className="text-sm text-gray-600">Regular Admins</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <CheckCircle className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {stats.activeToday}
              </div>
              <div className="text-sm text-gray-600">Active Today</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {stats.total}
              </div>
              <div className="text-sm text-gray-600">Total Admins</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between space-x-4">
            {/* ✅ PERMISSION: Only show search if user has search permission */}
            <CanAccess permission="admins.search">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search admins by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </CanAccess>

            <div className="flex items-center space-x-2">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Roles</option>
                <option value="super_admin">Super Admin</option>
                <option value="admin">Admin</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="blocked">Blocked</option>
                <option value="deleted">Deleted</option>
              </select>
            </div>
          </div>
        </div>

        {/* Admin Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-orange-50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                  Admin
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                  Role
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                  Contact
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                  Last Login
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-700">
                  Created
                </th>
                <th className="text-center px-6 py-4 text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAdmins.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    No admins found
                  </td>
                </tr>
              ) : (
                filteredAdmins.map((admin) => {
                  const RoleIcon = getRoleIcon(admin.role);
                  return (
                    <tr
                      key={admin.id}
                      className="hover:bg-orange-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-medium">
                            {admin.first_name[0]}
                            {admin.last_name[0]}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {admin.first_name} {admin.last_name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {admin.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <RoleIcon size={16} className="text-orange-600" />
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(
                              admin.role
                            )}`}
                          >
                            {getRoleName(admin)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {admin.country_code} {admin.phone_number}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            admin.status === "active"
                              ? "bg-green-100 text-green-800"
                              : admin.status === "blocked"
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {admin.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {admin.last_login
                          ? new Date(admin.last_login).toLocaleString()
                          : "Never"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {new Date(admin.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center space-x-2">
                          {admin.status === "deleted" ? (
                            // Restore button - uses edit permission
                            <CanAccess permission="admins.edit">
                              <button
                                onClick={() => handleRestoreAdmin(admin)}
                                className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                                title="Restore"
                              >
                                <RotateCcw size={16} />
                              </button>
                            </CanAccess>
                          ) : (
                            <>
                              {/* ✅ PERMISSION: Edit */}
                              <CanAccess permission="admins.edit">
                                <button
                                  onClick={() => handleEditAdmin(admin)}
                                  className="p-1 text-gray-400 hover:text-orange-600 transition-colors"
                                  title="Edit"
                                >
                                  <Edit size={16} />
                                </button>
                              </CanAccess>

                              {/* ✅ PERMISSION: Block/Unblock */}
                              <CanAccess permission="admins.block">
                                <button
                                  onClick={() => handleBlockAdmin(admin)}
                                  className={`p-1 transition-colors ${
                                    admin.status === "blocked"
                                      ? "text-gray-400 hover:text-green-600"
                                      : "text-gray-400 hover:text-amber-600"
                                  }`}
                                  title={
                                    admin.status === "blocked"
                                      ? "Unblock"
                                      : "Block"
                                  }
                                >
                                  {admin.status === "blocked" ? (
                                    <CheckCircle size={16} />
                                  ) : (
                                    <Ban size={16} />
                                  )}
                                </button>
                              </CanAccess>

                              {/* ✅ PERMISSION: Delete - also check not super admin */}
                              {admin.role !== "super_admin" && (
                                <CanAccess permission="admins.delete">
                                  <button
                                    onClick={() => handleDeleteAdmin(admin)}
                                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                    title="Delete"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </CanAccess>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Showing {filteredAdmins.length} of {admins.length} admins
          </div>
        </div>
      </div>

      {/* Add/Edit Modal - No CanAccess needed since button is already protected */}
      <AddEditAdminModal
        isOpen={showAddEditModal}
        admin={selectedAdmin}
        onClose={() => {
          setShowAddEditModal(false);
          setSelectedAdmin(null);
        }}
        onSubmit={handleSubmitAdmin}
      />
    </div>
  );
};
