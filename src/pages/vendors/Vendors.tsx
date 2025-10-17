// src/pages/vendors/Vendors.tsx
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
import { useVendors } from "@/hooks/useVendors";
import { usePagination } from "@/hooks/usePagination";
import { vendorService } from "@/api/vendor.service";
import {
  type VendorDetails,
  type VendorFilters,
  type CreateVendorPayload,
  type UpdateVendorPayload,
} from "@/types/vendor.types";
import { UserStatus } from "@/types/enums";
import { AddVendorModal } from "@/modals/vendorModals/AddVendorModal";
import { EditVendorModal } from "@/modals/vendorModals/EditVendorModal";
import { FilterModal } from "@/modals/vendorModals/FilterModal";
import { ManageCoinsModal } from "@/modals/vendorModals/ManageCoinsModal";
import { VendorDetailsModal } from "@/modals/vendorModals/VendorDetailsModal";
import { VendorActivationModal } from "@/modals/vendorModals/VendorActivationModal";
import { Pagination } from "@/components/common/Pagination";
import { CanAccess } from "@/components/CanAccess"; // ✅ Import permission component
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const Vendors: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<VendorFilters>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showCoinsModal, setShowCoinsModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showActivationModal, setShowActivationModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<VendorDetails | null>(
    null
  );

  const pagination = usePagination(10);
  const { vendors, loading, error, refetch, meta } = useVendors(
    pagination.currentPage,
    pagination.pageSize,
    { ...filters, search: searchTerm }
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

  const handleAddVendor = async (data: CreateVendorPayload) => {
    try {
      await vendorService.createVendor(data);
      toast.success("Vendor created successfully!");
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create vendor");
      throw error;
    }
  };

  const handleEditVendor = async (id: string, data: UpdateVendorPayload) => {
    try {
      await vendorService.updateVendor(id, data);
      toast.success("Vendor updated successfully!");
      refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update vendor");
      throw error;
    }
  };

  const handleDeleteVendor = async (id: string) => {
    if (confirm("Are you sure you want to delete this vendor?")) {
      try {
        await vendorService.softDeleteVendor(id);
        toast.success("Vendor deleted successfully!");
        refetch();
      } catch (error) {
        toast.error("Failed to delete vendor");
      }
    }
  };

  const handleBlockVendor = async (vendor: VendorDetails) => {
    const isBlocked = vendor.status === UserStatus.BLOCKED;
    if (
      confirm(
        `Are you sure you want to ${
          isBlocked ? "unblock" : "block"
        } this vendor?`
      )
    ) {
      try {
        if (isBlocked) {
          await vendorService.unblockVendor(vendor.id);
          toast.success("Vendor unblocked successfully!");
        } else {
          await vendorService.blockVendor(vendor.id);
          toast.success("Vendor blocked successfully!");
        }
        refetch();
      } catch (error) {
        toast.error(`Failed to ${isBlocked ? "unblock" : "block"} vendor`);
      }
    }
  };

  const handleActivateVendor = async (
    vendor: VendorDetails,
    approved: boolean
  ) => {
    try {
      if (approved) {
        await vendorService.activateVendor(vendor.id);
        toast.success("Vendor activated successfully!");
      } else {
        await vendorService.rejectVendor(vendor.id);
        toast.success("Vendor rejected successfully!");
      }
      refetch();
    } catch (error) {
      toast.error(`Failed to ${approved ? "activate" : "reject"} vendor`);
      throw error;
    }
  };

  const openEditModal = (vendor: VendorDetails) => {
    setSelectedVendor(vendor);
    setShowEditModal(true);
  };

  const openCoinsModal = (vendor: VendorDetails) => {
    setSelectedVendor(vendor);
    setShowCoinsModal(true);
  };

  const openDetailsModal = (vendor: VendorDetails) => {
    setSelectedVendor(vendor);
    setShowDetailsModal(true);
  };

  const openActivationModal = (vendor: VendorDetails) => {
    setSelectedVendor(vendor);
    setShowActivationModal(true);
  };

  const getStatusBadgeClass = (status: UserStatus) => {
    switch (status) {
      case UserStatus.ACTIVE:
        return "bg-green-100 text-green-800";
      case UserStatus.PENDING:
        return "bg-yellow-100 text-yellow-800";
      case UserStatus.BLOCKED:
        return "bg-red-100 text-red-800";
      case UserStatus.FROZEN:
        return "bg-blue-100 text-blue-800";
      case UserStatus.REJECTED:
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Vendor Management
          </h1>
          <p className="text-gray-600 mt-1">Manage and monitor all vendors</p>
        </div>

        {/* ✅ PERMISSION: Only show "Add Vendor" button if user has create permission */}
        <CanAccess permission="vendors.create">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Plus size={20} />
            Add Vendor
          </button>
        </CanAccess>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex items-center gap-4">
        {/* ✅ PERMISSION: Only show search if user has search permission */}
        <CanAccess permission="vendors.search">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search vendors by name, email, phone, or business..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </CanAccess>

        {/* ✅ PERMISSION: Only show filter button if user has filter permission */}
        <CanAccess permission="vendors.filter">
          <button
            onClick={() => setShowFilterModal(true)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter size={20} />
            Filters
          </button>
        </CanAccess>
      </div>

      {/* Vendors Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-12 text-red-600">
            <p>{error}</p>
          </div>
        ) : vendors.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <p className="text-lg">No vendors found</p>
            <p className="text-sm mt-1">
              Try adjusting your filters or search term
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      NO.
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Vendor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Business
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Discount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Wallet
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {vendors.map((vendor, index) => (
                    <tr
                      key={vendor.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        {(pagination.currentPage - 1) * pagination.pageSize + index + 1}
                      </td>
                      <td
                        onClick={() => navigate(`/vendors/${vendor.id}`)}
                        className="px-6 py-4 cursor-pointer"
                      >
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                            <span className="text-orange-600 font-semibold">
                              {vendor.first_name?.charAt(0) || "V"}
                            </span>
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {vendor.first_name} {vendor.last_name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {vendor.email || vendor.phone_number}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {vendor?.business_name || "-"}
                        </div>
                        <div className="text-sm text-gray-500">
                          {vendor?.business_label || "-"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {vendor.city || "-"}
                        </div>
                        <div className="text-sm text-gray-500">
                          {vendor.state || "-"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(
                            vendor.status
                          )}`}
                        >
                          {vendor.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {vendor?.discount_percentage
                          ? `${vendor.discount_percentage}%`
                          : "-"}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {vendor.wallet
                          ? `${vendor.wallet.current_balance} coins`
                          : "-"}
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2">
                          {/* ✅ PERMISSION: Activate - only for pending vendors */}
                          {vendor.status === UserStatus.PENDING && (
                            <CanAccess permission="vendors.activate">
                              <button
                                onClick={() => openActivationModal(vendor)}
                                className="text-green-600 hover:text-green-900"
                                title="Activate"
                              >
                                <CheckCircle size={18} />
                              </button>
                            </CanAccess>
                          )}

                          {/* ✅ PERMISSION: View Details */}
                          <CanAccess permission="vendors.view_details">
                            <button
                              onClick={() => openDetailsModal(vendor)}
                              className="text-blue-600 hover:text-blue-900"
                              title="View Details"
                            >
                              <Eye size={18} />
                            </button>
                          </CanAccess>

                          {/* ✅ PERMISSION: Edit */}
                          <CanAccess permission="vendors.edit">
                            <button
                              onClick={() => openEditModal(vendor)}
                              className="text-orange-600 hover:text-orange-900"
                              title="Edit"
                            >
                              <EditIcon size={18} />
                            </button>
                          </CanAccess>

                          {/* ✅ PERMISSION: Manage Coins */}
                          <CanAccess permission="vendors.manage_coins">
                            <button
                              onClick={() => openCoinsModal(vendor)}
                              className="text-purple-600 hover:text-purple-900"
                              title="Manage Coins"
                            >
                              <CoinsIcon size={18} />
                            </button>
                          </CanAccess>

                          {/* ✅ PERMISSION: Block/Unblock */}
                          <CanAccess permission="vendors.block">
                            <button
                              onClick={() => handleBlockVendor(vendor)}
                              className={
                                vendor.status === UserStatus.BLOCKED
                                  ? "text-green-600 hover:text-green-900"
                                  : "text-red-600 hover:text-red-900"
                              }
                              title={
                                vendor.status === UserStatus.BLOCKED
                                  ? "Unblock"
                                  : "Block"
                              }
                            >
                              <Ban size={18} />
                            </button>
                          </CanAccess>

                          {/* ✅ PERMISSION: Delete */}
                          <CanAccess permission="vendors.delete">
                            <button
                              onClick={() => handleDeleteVendor(vendor.id)}
                              className="text-gray-600 hover:text-gray-900"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </CanAccess>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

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
      <AddVendorModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddVendor}
      />

      <EditVendorModal
        isOpen={showEditModal}
        vendor={selectedVendor}
        onClose={() => {
          setShowEditModal(false);
          setSelectedVendor(null);
        }}
        onSubmit={handleEditVendor}
      />

      <FilterModal
        isOpen={showFilterModal}
        currentFilters={filters}
        onClose={() => setShowFilterModal(false)}
        onApply={(newFilters: any) => {
          setFilters(newFilters);
          pagination.goToPage(1);
        }}
      />

      <ManageCoinsModal
        isOpen={showCoinsModal}
        vendorName={
          selectedVendor
            ? `${selectedVendor.first_name} ${selectedVendor.last_name}`
            : ""
        }
        currentBalance={selectedVendor?.wallet?.current_balance || 0}
        vendorId={selectedVendor?.id || ""}
        onClose={() => {
          setShowCoinsModal(false);
          setSelectedVendor(null);
          refetch();
        }}
      />

      <VendorDetailsModal
        isOpen={showDetailsModal}
        vendor={selectedVendor}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedVendor(null);
        }}
      />

      <VendorActivationModal
        isOpen={showActivationModal}
        vendor={selectedVendor}
        onClose={() => {
          setShowActivationModal(false);
          setSelectedVendor(null);
        }}
        onSubmit={handleActivateVendor}
      />
    </div>
  );
};
