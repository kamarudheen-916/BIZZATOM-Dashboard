import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { ShopImagesModal } from '@/modals/vendorModals/ShopImagesModal';
import { useVendorImages } from '@/hooks/useVendorImages';

interface ShopImagesTabProps {
  vendorId: string;
}

export const ShopImagesTab: React.FC<ShopImagesTabProps> = ({ vendorId }) => {
  const [showImagesModal, setShowImagesModal] = useState(false);
  const { images, loading , refetch } = useVendorImages(vendorId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">Shop Images Gallery</h3>
        <button
          onClick={() => setShowImagesModal(true)}
          className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          Manage Images
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <ImageIcon className="text-blue-600 mt-0.5" size={20} />
          <div>
            <h4 className="font-semibold text-blue-900">Image Guidelines</h4>
            <ul className="text-sm text-blue-800 mt-1 space-y-1">
              <li>• Upload high-quality images showing your shop, products, or services</li>
              <li>• Recommended size: 1200x800px or higher</li>
              <li>• Supported formats: JPG, PNG (max 5MB per image)</li>
              <li>• Images help customers get a better view of your business</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Images Preview */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
        </div>
      ) : images?.length === 0 ? (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <ImageIcon className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-500 mb-4">No images uploaded yet</p>
          <button
            onClick={() => setShowImagesModal(true)}
            className="text-orange-600 hover:underline"
          >
            Upload your first image
          </button>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">
              {images?.length} image{images?.length !== 1 ? 's' : ''} uploaded
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images?.slice(0, 8).map(image => (
              <div
                key={image.id}
                className="aspect-square rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow"
              >
                <img
                  src={image.image_url || ''}
                  alt="Shop"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          {images?.length > 8 && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowImagesModal(true)}
                className="text-orange-600 hover:underline text-sm"
              >
                View all {images?.length} images
              </button>
            </div>
          )}
        </div>
      )}

      {/* Shop Images Modal */}
      <ShopImagesModal
        isOpen={showImagesModal}
        vendorId={vendorId}
        onClose={() => {setShowImagesModal(false); refetch();}}
      />
    </div>
  );
};
