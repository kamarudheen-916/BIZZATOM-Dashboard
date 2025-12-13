import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Power, PowerOff, CheckCircle, TrendingUp } from 'lucide-react';
import { usePromotions } from '@/hooks/usePromotions';
import { promotionService } from '@/api/promotion.service';
import { PromotionModal } from '@/modals/vendorModals/PromotionModal';
import type { Promotion } from '@/types/promotion.types';
import { OfferStatus } from '@/types/enums';
import { formatUTCDateTime } from '@/utils/dateUtils';

interface PromotionsTabProps {
  vendorId: string;
}

export const PromotionsTab: React.FC<PromotionsTabProps> = ({ vendorId }) => {
  const { promotions, loading, error, refetch } = usePromotions(1, 20, { vendor_id: [vendorId] }, false);
  const [showPromotionModal, setShowPromotionModal] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);

  const handleCreatePromotion = async (data: any) => {
    await promotionService.createPromotion({ ...data, vendor_id: vendorId });
    refetch();
  };

  const handleUpdatePromotion = async (data: any) => {
    if (selectedPromotion) {
      await promotionService.updatePromotion(selectedPromotion.id, data);
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this promotion?')) {
      await promotionService.deletePromotion(id);
      refetch();
    }
  };

  const handleToggleStatus = async (promotion: Promotion) => {
    if (promotion.status === OfferStatus.ACTIVE) {
      await promotionService.deactivatePromotion(promotion.id);
    } else {
      await promotionService.activatePromotion(promotion.id);
    }
    refetch();
  };

  const handleApprove = async (id: string) => {
    await promotionService.approvePromotion(id);
    refetch();
  };

  const openEditModal = (promotion: Promotion) => {
    setSelectedPromotion(promotion);
    setShowPromotionModal(true);
  };

  const openCreateModal = () => {
    setSelectedPromotion(null);
    setShowPromotionModal(true);
  };

  const getStatusBadge = (status: OfferStatus) => {
    const badges = {
      [OfferStatus.ACTIVE]: 'bg-green-100 text-green-800',
      [OfferStatus.INACTIVE]: 'bg-gray-100 text-gray-800',
      [OfferStatus.SCHEDULED]: 'bg-blue-100 text-blue-800',
      [OfferStatus.EXPIRED]: 'bg-red-100 text-red-800',
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Info Banner */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <TrendingUp className="text-purple-600 mt-0.5" size={20} />
          <div>
            <h4 className="font-semibold text-purple-900">Premium Promotions</h4>
            <p className="text-sm text-purple-800 mt-1">
              Promotions are always paid and provide premium visibility. They help boost your business reach and engagement.
            </p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Promotions Management</h3>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus size={18} />
          Create Promotion
        </button>
      </div>

      {/* Promotions List */}
      {error ? (
        <div className="text-center py-8 text-red-600">
          <p>{error}</p>
        </div>
      ) : promotions?.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No promotions created yet</p>
          <button
            onClick={openCreateModal}
            className="mt-4 text-purple-600 hover:underline"
          >
            Create your first promotion
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {promotions?.map(promotion => (
            <div key={promotion.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              {/* Promotion Image */}
              {promotion.image_url && (
                <div className="relative">
                  <img
                    src={promotion.image_url}
                    alt={promotion.title || 'Promotion'}
                    className="w-full h-40 object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="px-2 py-1 bg-purple-600 text-white text-xs font-semibold rounded">
                      PROMOTED
                    </span>
                  </div>
                </div>
              )}

              {/* Promotion Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{promotion.title || 'Untitled Promotion'}</h4>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(promotion.status)}`}>
                    {promotion.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                  <div>
                    <span className="font-medium">Amount:</span> ₹{promotion.total_amount}
                  </div>
                  <div>
                    <span className="font-medium">Clicks:</span> {promotion.click_count}
                  </div>
                  <div>
                    <span className="font-medium">Audience:</span> {promotion.target_audience}
                  </div>
                  {promotion.valid_from && (
                    <div className="col-span-2">
                      <span className="font-medium">Valid:</span>{' '}
                      {formatUTCDateTime(promotion.valid_from)} -{' '}
                      {promotion.valid_until ? formatUTCDateTime(promotion.valid_until) : 'No end date'}
                    </div>
                  )}
                </div>

                {promotion.deep_link && (
                  <div className="mb-3 text-xs">
                    <span className="font-medium text-gray-600">Link:</span>{' '}
                    <a
                      href={promotion.deep_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 hover:underline truncate block"
                    >
                      {promotion.deep_link}
                    </a>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {/* {promotion.status === OfferStatus.SCHEDULED && (
                    <button
                      onClick={() => handleApprove(promotion.id)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                      title="Approve"
                    >
                      <CheckCircle size={14} />
                      Approve
                    </button>
                  )} */}
                  <button
                    onClick={() => handleToggleStatus(promotion)}
                    className={`flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm rounded ${promotion.status === OfferStatus.ACTIVE
                      ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                      }`}
                    title={promotion.status === OfferStatus.ACTIVE ? 'Deactivate' : 'Activate'}
                  >
                    {promotion.status === OfferStatus.ACTIVE ? <PowerOff size={14} /> : <Power size={14} />}
                    {promotion.status === OfferStatus.ACTIVE ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => openEditModal(promotion)}
                    className="p-1.5 text-purple-600 hover:bg-purple-50 rounded"
                    title="Edit"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(promotion.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Promotion Modal */}
      <PromotionModal
        isOpen={showPromotionModal}
        promotion={selectedPromotion}
        vendorId={vendorId}
        onClose={() => {
          setShowPromotionModal(false);
          setSelectedPromotion(null);
        }}
        onSubmit={selectedPromotion ? handleUpdatePromotion : handleCreatePromotion}
      />
    </div>
  );
};
