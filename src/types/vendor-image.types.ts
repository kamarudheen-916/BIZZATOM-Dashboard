export interface VendorImage {
  id: string;
  user_id: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CreateVendorImagePayload {
  user_id?: string; // Optional for admins
  image: File;
}

export interface VendorImagesResponse {
  data: VendorImage[];
}
