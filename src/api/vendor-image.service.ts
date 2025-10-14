import { http } from '@/api/client';
import type {
  VendorImage,
  VendorImagesResponse,
  CreateVendorImagePayload,
} from '@/types/vendor-image.types';

const API_VERSION = 'v1';

class VendorImageService {
  private basePath = `/${API_VERSION}/vendor-images`;

  /**
   * Fetch all vendor images (Admin)
   */
  async fetchAllImages(): Promise<VendorImagesResponse> {
    const response = await http.get<VendorImagesResponse>(this.basePath);
    return response.data;
  }

  /**
   * Fetch images for specific vendor
   */
  async fetchVendorImages(vendorId?: string): Promise<VendorImagesResponse> {
    const params: any = {};
    if (vendorId) params.vendor_id = vendorId;

    const response = await http.get<VendorImagesResponse>(
      `${this.basePath}/vendor`,
      { params }
    );
    return response.data;
  }

  /**
   * Get single image by ID
   */
  async getImageById(id: string): Promise<VendorImage> {
    const response = await http.get<VendorImage>(`${this.basePath}/${id}`);
    return response.data;
  }

  /**
   * Upload new vendor image
   */
  async uploadImage(payload: CreateVendorImagePayload): Promise<VendorImage> {
    const formData = new FormData();
    formData.append('image', payload.image);
    if (payload.user_id) {
      formData.append('user_id', payload.user_id);
    }

    const response = await http.post<VendorImage>(this.basePath, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  }

  /**
   * Update vendor image
   */
  async updateImage(id: string, image: File): Promise<VendorImage> {
    const formData = new FormData();
    formData.append('image', image);

    const response = await http.patch<VendorImage>(
      `${this.basePath}/${id}`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );

    return response.data;
  }

  /**
   * Delete vendor image
   */
  async deleteImage(id: string): Promise<void> {
    await http.delete(`${this.basePath}/${id}`);
  }
}

export const vendorImageService = new VendorImageService();
