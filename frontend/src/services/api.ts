import { config, getImageFullUrl } from '../config';
import { ApiResponse, ImageRecord } from '../types';

const API_BASE = `${config.apiBaseUrl}/images`;

export const api = {
  async uploadAndTransform(file: File): Promise<ApiResponse<ImageRecord>> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    return response.json();
  },

  async getImages(): Promise<ApiResponse<ImageRecord[]>> {
    const response = await fetch(API_BASE);
    return response.json();
  },

  async getImageInfo(id: string): Promise<ApiResponse<ImageRecord>> {
    const response = await fetch(`${API_BASE}/${id}/info`);
    return response.json();
  },

  async deleteImage(id: string): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  getImageUrl(id: string): string {
    return `${API_BASE}/${id}`;
  },

  getShareableUrl(id: string): string {
    return getImageFullUrl(id);
  },
};
