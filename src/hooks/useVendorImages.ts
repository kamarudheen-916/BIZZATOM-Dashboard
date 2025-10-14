import { useState, useEffect } from 'react';
import { vendorImageService } from '@/api/vendor-image.service';
import type { VendorImage } from '@/types/vendor-image.types';

interface UseVendorImagesReturn {
  images: VendorImage[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useVendorImages = (vendorId?: string): UseVendorImagesReturn => {
  const [images, setImages] = useState<VendorImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = async () => {
    setLoading(true);
    setError(null);

    try {
      const response: any = await vendorImageService.fetchVendorImages(vendorId);
      setImages(response);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to fetch images';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [vendorId]);

  return {
    images,
    loading,
    error,
    refetch: fetchImages,
  };
};
