import { useState, useEffect, useCallback } from 'react';
import { Header, UploadZone, ImageGallery, Toast, ToastType } from './components';
import { api } from './services/api';
import { ImageRecord, PendingImage } from './types';

function App() {
  const [images, setImages] = useState<ImageRecord[]>([]);
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);
  const [isTransforming, setIsTransforming] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType; visible: boolean }>({
    message: '',
    type: 'info',
    visible: false,
  });

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type, visible: true });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const fetchImages = useCallback(async () => {
    try {
      const response = await api.getImages();
      if (response.success && response.data) {
        setImages(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch images:', error);
    }
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const handleFileSelect = (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    const id = `pending-${Date.now()}`;
    
    setPendingImage({
      id,
      file,
      previewUrl,
      originalName: file.name,
    });
  };

  const handleRemovePending = () => {
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
    }
  };

  const handleTransform = async () => {
    if (!pendingImage) return;

    setIsTransforming(true);
    try {
      const response = await api.uploadAndTransform(pendingImage.file);
      if (response.success && response.data) {
        setImages((prev) => [response.data!, ...prev]);
        showToast('Image transformed successfully!', 'success');
        URL.revokeObjectURL(pendingImage.previewUrl);
        setPendingImage(null);
      } else {
        showToast(response.error || 'Failed to transform image', 'error');
      }
    } catch (error) {
      console.error('Transform failed:', error);
      showToast('Failed to transform image. Please try again.', 'error');
    } finally {
      setIsTransforming(false);
    }
  };

  const handleImageDeleted = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    showToast('Image deleted successfully', 'success');
  };

  return (
    <div className="min-h-screen bg-void-950 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-gold-500/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-electric-500/[0.03] rounded-full blur-[150px]" />
      </div>

      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <Header />
        <UploadZone
          onFileSelect={handleFileSelect}
          pendingImage={pendingImage}
          onRemovePending={handleRemovePending}
          onTransform={handleTransform}
          isTransforming={isTransforming}
        />
        <ImageGallery images={images} onImageDeleted={handleImageDeleted} />
      </div>

      <footer className="relative z-10 text-center py-12 border-t border-void-800/50">
        <p className="text-void-500 text-sm">
          Powered by <span className="text-void-400">remove.bg</span> • Built with React & TypeScript
        </p>
      </footer>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={hideToast}
      />
    </div>
  );
}

export default App;
