// src/pages/category/Categories.tsx
import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit as EditIcon, Trash2, Power, PowerOff, RotateCcw } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';
import { categoryService } from '@/api/category.service';
import { AddCategoryModal } from '@/modals/categoryModals/AddCategoryModal';
import { EditCategoryModal } from '@/modals/categoryModals/EditCategoryModal';
import type { Category, CreateCategoryPayload, UpdateCategoryPayload } from '@/types/category.types';
import { CanAccess } from '@/components/CanAccess'; // ✅ Import permission component
import toast from 'react-hot-toast';

export const Categories: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [includeDeleted, setIncludeDeleted] = useState(false);

  const { categories, loading, error, refetch } = useCategories(includeDeleted);

  // Filter categories based on search and status
  const filteredCategories = useMemo(() => {
    return categories.filter(category => {
      const matchesSearch = category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.description?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = 
        statusFilter === 'all' ? true :
        statusFilter === 'active' ? category.is_active :
        !category.is_active;

      return matchesSearch && matchesStatus;
    });
  }, [categories, searchTerm, statusFilter]);

  // Calculate stats
  const stats = useMemo(() => {
    const activeCategories = categories.filter(c => c.is_active && !c.deleted_at).length;
    const totalCategories = categories.filter(c => !c.deleted_at).length;
    const inactiveCategories = totalCategories - activeCategories;
    
    return {
      total: totalCategories,
      active: activeCategories,
      inactive: inactiveCategories,
      deleted: categories.filter(c => c.deleted_at).length,
    };
  }, [categories]);

  const handleAddCategory = async (data: CreateCategoryPayload) => {
    try {
      const response = await categoryService.createCategory(data);
      toast.success(response.message || 'Category created successfully!');
      refetch();
      setShowAddModal(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create category');
      throw error;
    }
  };

  const handleEditCategory = async (id: string, data: UpdateCategoryPayload) => {
    try {
      const response = await categoryService.updateCategory(id, data);
      toast.success(response.message || 'Category updated successfully!');
      refetch();
      setShowEditModal(false);
      setSelectedCategory(null);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update category');
      throw error;
    }
  };

  const handleToggleStatus = async (category: Category) => {
    try {
      const response = await categoryService.toggleStatus(category.id);
      toast.success(response.message || 'Status changed successfully!');
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to change status');
    }
  };

  const handleSoftDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const response = await categoryService.softDeleteCategory(id);
      toast.success(response.message || 'Category deleted successfully!');
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete category');
    }
  };

  const handleRestore = async (id: string) => {
    if (!confirm('Are you sure you want to restore this category?')) return;

    try {
      const response = await categoryService.restoreCategory(id);
      toast.success(response.message || 'Category restored successfully!');
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to restore category');
    }
  };

  const openEditModal = (category: Category) => {
    setSelectedCategory(category);
    setShowEditModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Category Management</h1>
          <p className="text-gray-600 mt-1">Manage product categories and organize vendors</p>
        </div>

        {/* ✅ PERMISSION: Only show "Add Category" button if user has create permission */}
        <CanAccess permission="categories.create">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Plus size={20} />
            Add Category
          </button>
        </CanAccess>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Categories</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="text-3xl">📁</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="text-3xl">✅</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Inactive</p>
              <p className="text-2xl font-bold text-gray-600">{stats.inactive}</p>
            </div>
            <div className="text-3xl">⏸️</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Deleted</p>
              <p className="text-2xl font-bold text-red-600">{stats.deleted}</p>
            </div>
            <div className="text-3xl">🗑️</div>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-4 flex-wrap">
          {/* ✅ PERMISSION: Only show search if user has search permission */}
          <CanAccess permission="categories.search">
            <div className="flex-1 relative min-w-[300px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </CanAccess>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeDeleted}
              onChange={(e) => setIncludeDeleted(e.target.checked)}
              className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
            />
            <span className="text-sm text-gray-700">Show Deleted</span>
          </label>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-12 text-red-600">
            <p>{error}</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <p className="text-lg">No categories found</p>
            <p className="text-sm mt-1">Try adjusting your filters or create a new category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className={`rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-lg ${
                  category.deleted_at
                    ? 'bg-red-50 border-red-200 opacity-75'
                    : category.is_active
                    ? 'bg-gradient-to-br from-orange-50 to-white border-orange-200 hover:border-orange-300 hover:scale-105'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{category.icon_url || '📦'}</div>
                  <div className="flex items-center gap-2">
                    {category.deleted_at ? (
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                        Deleted
                      </span>
                    ) : (
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          category.is_active
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {category.is_active ? 'Active' : 'Inactive'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 capitalize">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {category.description || 'No description provided'}
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="font-medium">Sort:</span>
                    <span>{category.sort_order}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {category.deleted_at ? (
                      // Restore button - no specific permission, uses edit permission
                      <CanAccess permission="categories.edit">
                        <button
                          onClick={() => handleRestore(category.id)}
                          className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                          title="Restore"
                        >
                          <RotateCcw size={16} />
                        </button>
                      </CanAccess>
                    ) : (
                      <>
                        {/* ✅ PERMISSION: Block/Unblock (toggle status) */}
                        <CanAccess permission="categories.block">
                          <button
                            onClick={() => handleToggleStatus(category)}
                            className={`p-1.5 rounded transition-colors ${
                              category.is_active
                                ? 'text-yellow-600 hover:bg-yellow-50'
                                : 'text-green-600 hover:bg-green-50'
                            }`}
                            title={category.is_active ? 'Deactivate' : 'Activate'}
                          >
                            {category.is_active ? <PowerOff size={16} /> : <Power size={16} />}
                          </button>
                        </CanAccess>

                        {/* ✅ PERMISSION: Edit */}
                        <CanAccess permission="categories.edit">
                          <button
                            onClick={() => openEditModal(category)}
                            className="p-1.5 text-orange-600 hover:bg-orange-50 rounded transition-colors"
                            title="Edit"
                          >
                            <EditIcon size={16} />
                          </button>
                        </CanAccess>

                        {/* ✅ PERMISSION: Delete */}
                        <CanAccess permission="categories.delete">
                          <button
                            onClick={() => handleSoftDelete(category.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </CanAccess>
                      </>
                    )}
                  </div>
                </div>

                {/* Metadata */}
                <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
                  <span>Created: {new Date(category.created_at).toLocaleDateString()}</span>
                  <span>ID: {category.id.slice(0, 8)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals - No CanAccess needed here since buttons are already protected */}
      <AddCategoryModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddCategory}
      />

      <EditCategoryModal
        isOpen={showEditModal}
        category={selectedCategory}
        onClose={() => {
          setShowEditModal(false);
          setSelectedCategory(null);
        }}
        onSubmit={handleEditCategory}
      />
    </div>
  );
};
