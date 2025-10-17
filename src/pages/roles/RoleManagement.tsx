// src/pages/roles/RoleManagement.tsx
import React, { useState, useMemo } from 'react';
import { Search, Plus, Shield, Edit, Trash2, Users, Lock } from 'lucide-react';
import { useRoles } from '@/hooks/useRoles';
import { roleService } from '@/api/role.service';
import { AddEditRoleModal } from '@/modals/roleModals/AddEditRoleModal';
import { CanAccess } from '@/components/CanAccess'; // ✅ Import permission component
import toast from 'react-hot-toast';
import type { Role, CreateRolePayload, UpdateRolePayload } from '@/types/role.types';

export const RoleManagement: React.FC = () => {
  const { roles, loading, error, refetch } = useRoles();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const filteredRoles = useMemo(() => {
    return roles.filter(
      (role) =>
        role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [roles, searchTerm]);

  const handleAddRole = () => {
    setSelectedRole(null);
    setShowAddEditModal(true);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setShowAddEditModal(true);
  };

  const handleSubmitRole = async (data: CreateRolePayload | UpdateRolePayload) => {
    try {
      if (selectedRole) {
        await roleService.updateRole(selectedRole.id, data as UpdateRolePayload);
        toast.success('Role updated successfully!');
      } else {
        await roleService.createRole(data as CreateRolePayload);
        toast.success('Role created successfully!');
      }
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || `Failed to ${selectedRole ? 'update' : 'create'} role`);
      throw error;
    }
  };

  const handleDeleteRole = async (role: Role) => {
    if (role.is_system_role) {
      toast.error('Cannot delete system roles');
      return;
    }

    if (confirm(`Are you sure you want to delete the role "${role.name}"? This action cannot be undone.`)) {
      try {
        await roleService.deleteRole(role.id);
        toast.success('Role deleted successfully!');
        refetch();
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to delete role');
      }
    }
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
        <button onClick={refetch} className="mt-4 text-orange-600 hover:text-orange-700">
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
          <h1 className="text-3xl font-bold text-gray-900">Role Management</h1>
          <p className="text-gray-600 mt-1">Create and manage custom roles with specific permissions</p>
        </div>

        {/* ✅ PERMISSION: Only show "Create Role" button if user has create permission */}
        <CanAccess permission="roles.create">
          <button
            onClick={handleAddRole}
            className="bg-orange-600 text-white px-6 py-3 rounded-xl hover:bg-orange-700 transition-colors flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Create Role</span>
          </button>
        </CanAccess>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Shield className="text-orange-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{roles.length}</div>
              <div className="text-sm text-gray-600">Total Roles</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Lock className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {roles.filter((r) => r.is_system_role).length}
              </div>
              <div className="text-sm text-gray-600">System Roles</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-lg border border-orange-100">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="text-green-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {roles.filter((r) => !r.is_system_role).length}
              </div>
              <div className="text-sm text-gray-600">Custom Roles</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-lg border border-orange-100">
        <div className="p-6 border-b border-gray-200">
          {/* ✅ PERMISSION: Only show search if user has search permission */}
          <CanAccess permission="roles.search">
            <div className="relative max-w-md">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search roles by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </CanAccess>
        </div>

        {/* Role Cards */}
        <div className="p-6">
          {filteredRoles.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Shield size={48} className="mx-auto mb-4 opacity-30" />
              <p>No roles found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="border border-gray-200 rounded-xl p-5 hover:border-orange-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                        <Shield className="text-white" size={20} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{role.name}</h3>
                        <p className="text-xs text-gray-500">{role.slug}</p>
                      </div>
                    </div>
                    {role.is_system_role && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                        System
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{role.description}</p>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-gray-500">Permissions</span>
                    <span className="font-semibold text-orange-600">
                      {role.permissions.includes('*') ? 'All' : role.permissions.length}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* ✅ PERMISSION: Edit button */}
                    {!role.is_system_role && (
                    <CanAccess permission="roles.edit">
                      <button
                        onClick={() => handleEditRole(role)}
                        className="flex-1 px-3 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
                      >
                        <Edit size={14} />
                        <span>Edit</span>
                      </button>
                    </CanAccess>
                    )}

                    {/* ✅ PERMISSION: Delete button - also check not system role */}
                    {!role.is_system_role && (
                      <CanAccess permission="roles.delete">
                        <button
                          onClick={() => handleDeleteRole(role)}
                          className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </CanAccess>
                    )}
                  </div>

                  <div className="mt-3 text-xs text-gray-400">
                    Created {new Date(role.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal - No CanAccess needed since buttons are already protected */}
      <AddEditRoleModal
        isOpen={showAddEditModal}
        role={selectedRole}
        onClose={() => {
          setShowAddEditModal(false);
          setSelectedRole(null);
        }}
        onSubmit={handleSubmitRole}
      />
    </div>
  );
};
