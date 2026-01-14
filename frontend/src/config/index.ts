
const isDev = import.meta.env.DEV;

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_URL || (isDev ? '/api' : '/api'),
  isProduction: import.meta.env.PROD,
};

export function getImageFullUrl(imageId: string): string {
  return `${window.location.origin}/api/images/${imageId}`;
}

