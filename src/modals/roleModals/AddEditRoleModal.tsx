// src/modals/roleModals/AddEditRoleModal.tsx
import React, { useState, useEffect } from 'react';
import { X, Save, Shield, ChevronDown, ChevronRight } from 'lucide-react';
import { usePermissions as usePermissionsList } from '@/hooks/useRoles';
import type { Role, CreateRolePayload, UpdateRolePayload } from '@/types/role.types';

interface AddEditRoleModalProps {
  isOpen: boolean;
  role?: Role | null;
  onClose: () => void;
  onSubmit: (data: CreateRolePayload | UpdateRolePayload) => Promise<void>;
}

export const AddEditRoleModal: React.FC<AddEditRoleModalProps> = ({
  isOpen,
  role,
  onClose,
  onSubmit,
}) => {
  const { permissionGroups, loading: permissionsLoading } = usePermissionsList();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(['users', 'vendors']));

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    permissions: [] as string[],
  });

  useEffect(() => {
    if (role) {
      setFormData({
        name: role.name,
        slug: role.slug,
        description: role.description,
        permissions: role.permissions || [],
      });
      // Expand groups that have selected permissions
      const groupsToExpand = new Set<string>();
      Object.keys(permissionGroups).forEach((groupKey) => {
        const groupPerms = permissionGroups[groupKey].permissions.map((p) => p.key);
        if (groupPerms.some((p) => role.permissions.includes(p))) {
          groupsToExpand.add(groupKey);
        }
      });
      setExpandedGroups(groupsToExpand);
    } else {
      setFormData({
        name: '',
        slug: '',
        description: '',
        permissions: [],
      });
      setExpandedGroups(new Set(['users', 'vendors']));
    }
    setError('');
  }, [role, isOpen, permissionGroups]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.permissions.length === 0) {
      setError('Please select at least one permission');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (role) {
        const { slug, ...updateData } = formData;
        await onSubmit(updateData);
      } else {
        await onSubmit(formData as CreateRolePayload);
      }
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const togglePermission = (permission: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter((p) => p !== permission)
        : [...prev.permissions, permission],
    }));
  };

  const toggleGroupPermissions = (groupKey: string) => {
    const groupPermissions = permissionGroups[groupKey].permissions.map((p) => p.key);
    const allSelected = groupPermissions.every((p) => formData.permissions.includes(p));

    setFormData((prev) => ({
      ...prev,
      permissions: allSelected
        ? prev.permissions.filter((p) => !groupPermissions.includes(p))
        : [...new Set([...prev.permissions, ...groupPermissions])],
    }));
  };

  const toggleGroupExpanded = (groupKey: string) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(groupKey)) {
        newSet.delete(groupKey);
      } else {
        newSet.add(groupKey);
      }
      return newSet;
    });
  };

  const getGroupStatus = (groupKey: string) => {
    const groupPermissions = permissionGroups[groupKey].permissions.map((p) => p.key);
    const selectedCount = groupPermissions.filter((p) => formData.permissions.includes(p)).length;
    
    if (selectedCount === 0) return 'none';
    if (selectedCount === groupPermissions.length) return 'all';
    return 'some';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Shield className="text-orange-600" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {role ? 'Edit Role' : 'Create New Role'}
              </h2>
              <p className="text-sm text-gray-500">
                {role ? 'Update role details and permissions' : 'Define role details and assign permissions'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Role Details */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <h3 className="font-semibold text-gray-900">Role Information</h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g., Project Manager"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role Slug <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '_') })}
                    required
                    disabled={!!role}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="e.g., project_manager"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {role ? 'Slug cannot be changed' : 'Unique identifier (lowercase, underscores only)'}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 resize-none"
                  placeholder="Brief description of this role's purpose"
                />
              </div>
            </div>

            {/* Permissions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Permissions</h3>
                <div className="text-sm text-gray-600">
                  {formData.permissions.length} permission{formData.permissions.length !== 1 ? 's' : ''} selected
                </div>
              </div>

              {permissionsLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
                  <p className="text-gray-500 mt-2 text-sm">Loading permissions...</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto border border-gray-200 rounded-lg">
                  {Object.keys(permissionGroups).map((groupKey) => {
                    const group = permissionGroups[groupKey];
                    const isExpanded = expandedGroups.has(groupKey);
                    const status = getGroupStatus(groupKey);

                    return (
                      <div key={groupKey} className="border-b border-gray-100 last:border-0">
                        <div
                          className={`flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                            status === 'all' ? 'bg-orange-50' : ''
                          }`}
                        >
                          <div className="flex items-center space-x-3 flex-1" onClick={() => toggleGroupExpanded(groupKey)}>
                            {isExpanded ? (
                              <ChevronDown size={16} className="text-gray-400" />
                            ) : (
                              <ChevronRight size={16} className="text-gray-400" />
                            )}
                            <div>
                              <div className="font-medium text-gray-900">{group.label}</div>
                              <div className="text-xs text-gray-500">
                                {group.permissions.filter((p) => formData.permissions.includes(p.key)).length} /{' '}
                                {group.permissions.length} selected
                              </div>
                            </div>
                          </div>
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={status === 'all'}
                              onChange={() => toggleGroupPermissions(groupKey)}
                              className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                            />
                            <span className="text-sm text-gray-600">Select All</span>
                          </label>
                        </div>

                        {isExpanded && (
                          <div className="bg-gray-50 px-4 py-2 space-y-2">
                            {group.permissions.map((permission) => (
                              <label
                                key={permission.key}
                                className="flex items-start space-x-3 p-3 bg-white rounded-lg hover:bg-orange-50 cursor-pointer transition-colors"
                              >
                                <input
                                  type="checkbox"
                                  checked={formData.permissions.includes(permission.key)}
                                  onChange={() => togglePermission(permission.key)}
                                  className="mt-0.5 w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                                />
                                <div className="flex-1">
                                  <div className="text-sm font-medium text-gray-900">{permission.label}</div>
                                  <div className="text-xs text-gray-500">{permission.description}</div>
                                  <div className="text-xs text-orange-600 mt-1 font-mono">{permission.key}</div>
                                </div>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-end space-x-3 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || formData.permissions.length === 0}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 transition-colors"
          >
            <Save size={16} />
            <span>{loading ? 'Saving...' : role ? 'Update Role' : 'Create Role'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
