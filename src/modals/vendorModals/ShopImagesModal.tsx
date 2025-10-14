import React, { useState } from 'react';
import { X, Upload, Trash2 } from 'lucide-react';
import { useVendorImages } from '@/hooks/useVendorImages';
import { vendorImageService } from '@/api/vendor-image.service';

interface ShopImagesModalProps {
  isOpen: boolean;
  vendorId: string;
  onClose: () => void;
}

export const ShopImagesModal: React.FC<ShopImagesModalProps> = ({
  isOpen,
  vendorId,
  onClose,
  
}) => {
  const { images, loading, refetch } = useVendorImages(vendorId);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    setUploading(true);

    try {
      await vendorImageService.uploadImage({ image: file, user_id: vendorId });
      refetch();
      e.target.value = ''; // Reset input
    } catch (error) {
      console.error('Failed to upload image:', error);
      alert('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (imageId: string) => {
    if (confirm('Are you sure you want to delete this image?')) {
      try {
        await vendorImageService.deleteImage(imageId);
        refetch();
      } catch (error) {
        console.error('Failed to delete image:', error);
        alert('Failed to delete image');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Shop Images Gallery</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Upload Section */}
            <div>
              <label className="block w-full cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-orange-600 hover:bg-orange-50 transition-colors">
                  <Upload className="mx-auto text-gray-400 mb-3" size={48} />
                  <p className="text-gray-600 font-medium mb-1">
                    {uploading ? 'Uploading...' : 'Click to upload images'}
                  </p>
                  <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </div>
              </label>
            </div>

            {/* Images Grid */}
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              </div>
            ) : images?.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p>No images uploaded yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images?.map(image => (
                  <div
                    key={image.id}
                    className="relative group rounded-lg overflow-hidden border border-gray-200 aspect-square"
                  >
                    <img
                      src={image.image_url || ''}
                      alt="Shop"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                      <button
                        onClick={() => handleDelete(image.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-3 bg-red-600 text-white rounded-full hover:bg-red-700"
                        title="Delete"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
                      <p className="text-xs text-white">
                        {new Date(image.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 flex justify-between items-center bg-gray-50">
          <p className="text-sm text-gray-600">
            {images?.length} image{images?.length !== 1 ? 's' : ''} uploaded
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
