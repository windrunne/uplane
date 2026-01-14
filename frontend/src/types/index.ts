export interface ImageRecord {
  id: string;
  originalName: string;
  processedUrl: string;
  createdAt: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
}

export interface PendingImage {
  id: string;
  file: File;
  previewUrl: string;
  originalName: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
