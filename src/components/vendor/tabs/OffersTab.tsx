import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Power, PowerOff, CheckCircle } from 'lucide-react';
import { useOffers } from '@/hooks/useOffers';
import { offerService } from '@/api/offer.service';
import { OfferModal } from '@/modals/vendorModals/OfferModal';
import type { Offer } from '@/types/offer.types';
import { OfferStatus } from '@/types/enums';

interface OffersTabProps {
  vendorId: string;
}

export const OffersTab: React.FC<OffersTabProps> = ({ vendorId }) => {
  const { offers, loading, error, refetch } = useOffers(1, 20, { vendor_id: vendorId}, false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  const handleCreateOffer = async (data: any) => {
    await offerService.createOffer({ ...data, vendor_id: vendorId });
    refetch();
  };

  const handleUpdateOffer = async (data: any) => {
    if (selectedOffer) {
      await offerService.updateOffer(selectedOffer.id, data);
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      await offerService.deleteOffer(id);
      refetch();
    }
  };

  const handleToggleStatus = async (offer: Offer) => {
    if (offer.status === OfferStatus.ACTIVE) {
      await offerService.deactivateOffer(offer.id);
    } else {
      await offerService.activateOffer(offer.id);
    }
    refetch();
  };

  const handleApprove = async (id: string) => {
    await offerService.approveOffer(id);
    refetch();
  };

  const openEditModal = (offer: Offer) => {
    setSelectedOffer(offer);
    setShowOfferModal(true);
  };

  const openCreateModal = () => {
    setSelectedOffer(null);
    setShowOfferModal(true);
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
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Offers Management</h3>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          <Plus size={18} />
          Create Offer
        </button>
      </div>

      {/* Offers List */}
      {error ? (
        <div className="text-center py-8 text-red-600">
          <p>{error}</p>
        </div>
      ) : offers?.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No offers created yet</p>
          <button
            onClick={openCreateModal}
            className="mt-4 text-orange-600 hover:underline"
          >
            Create your first offer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {offers?.map(offer => (
            <div key={offer.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              {/* Offer Image */}
              {offer.image_url && (
                <img
                  src={offer.image_url}
                  alt={offer.title}
                  className="w-full h-40 object-cover"
                />
              )}
              {/* Offer Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{offer.title}</h4>
                  <div className="flex gap-1">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(offer.status)}`}>
                      {offer.status}
                    </span>
                    {offer.is_paid_offer && (
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                        Paid
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {offer.description}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                  <div>
                    <span className="font-medium">Type:</span> {offer.offer_type}
                  </div>
                  <div>
                    <span className="font-medium">Discount:</span> {offer.discount_value}
                  </div>
                  {offer.valid_from && (
                    <div className="col-span-2">
                      <span className="font-medium">Valid:</span>{' '}
                      {new Date(offer.valid_from).toLocaleDateString()} -{' '}
                      {offer.valid_until ? new Date(offer.valid_until).toLocaleDateString() : 'No end date'}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {/* {offer.status === OfferStatus.SCHEDULED && (
                    <button
                      onClick={() => handleApprove(offer.id)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                      title="Approve"
                    >
                      <CheckCircle size={14} />
                      Approve
                    </button>
                  )} */}
                  <button
                    onClick={() => handleToggleStatus(offer)}
                    className={`flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-sm rounded ${
                      offer.status === OfferStatus.ACTIVE
                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                    title={offer.status === OfferStatus.ACTIVE ? 'Deactivate' : 'Activate'}
                  >
                    {offer.status === OfferStatus.ACTIVE ? <PowerOff size={14} /> : <Power size={14} />}
                    {offer.status === OfferStatus.ACTIVE ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => openEditModal(offer)}
                    className="p-1.5 text-orange-600 hover:bg-orange-50 rounded"
                    title="Edit"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(offer.id)}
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

      {/* Offer Modal */}
      <OfferModal
        isOpen={showOfferModal}
        offer={selectedOffer}
        vendorId={vendorId}
        onClose={() => {
          setShowOfferModal(false);
          setSelectedOffer(null);
        }}
        onSubmit={selectedOffer ? handleUpdateOffer : handleCreateOffer}
      />
    </div>
  );
};
