import { motion, AnimatePresence } from 'framer-motion';
import { PhotoIcon } from '@heroicons/react/24/outline';
import { ImageRecord } from '../types';
import { ImageCard } from './ImageCard';

interface ImageGalleryProps {
  images: ImageRecord[];
  onImageDeleted: (id: string) => void;
}

export function ImageGallery({ images, onImageDeleted }: ImageGalleryProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="mt-20"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-void-800/50 border border-void-700/50 flex items-center justify-center">
            <PhotoIcon className="w-5 h-5 text-void-400" />
          </div>
          <div>
            <h2 className="text-xl font-display font-semibold text-void-100">
              Your Images
            </h2>
            <p className="text-sm text-void-500">
              {images.length} {images.length === 1 ? 'image' : 'images'} processed
            </p>
          </div>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-void-700/50 to-transparent" />
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ImageCard
                image={image}
                onDelete={() => onImageDeleted(image.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
