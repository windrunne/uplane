import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import {
  CloudArrowUpIcon,
  ArrowPathIcon,
  XMarkIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';
import { PendingImage } from '../types';
import { formatFileSize } from '../utils';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  pendingImage: PendingImage | null;
  onRemovePending: () => void;
  onTransform: () => void;
  isTransforming: boolean;
}

export function UploadZone({
  onFileSelect,
  pendingImage,
  onRemovePending,
  onTransform,
  isTransforming,
}: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    maxFiles: 1,
    disabled: isTransforming || !!pendingImage,
  });
  
  if (pendingImage) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel p-6 sm:p-8"
      >
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 to-electric-500/20 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative aspect-square rounded-xl overflow-hidden transparency-grid">
              <img
                src={pendingImage.previewUrl}
                alt={pendingImage.originalName}
                className="w-full h-full object-contain"
              />
            </div>
            
            {!isTransforming && (
              <button
                onClick={onRemovePending}
                className="absolute top-3 right-3 p-2 rounded-lg bg-void-900/90 border border-void-700/50 text-void-400 hover:text-ember-400 hover:border-ember-500/50 transition-colors"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            )}

            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 px-4 py-3 rounded-lg bg-void-950/90 backdrop-blur-sm border border-void-700/50">
              <PhotoIcon className="w-5 h-5 text-void-500 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-void-200 truncate">
                  {pendingImage.originalName}
                </p>
                <p className="text-xs text-void-500">
                  {formatFileSize(pendingImage.file.size)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center text-center lg:text-left">
            <div className="mb-8">
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-void-100 mb-4">
                Ready to transform
              </h3>
              <p className="text-void-400 leading-relaxed">
                Your image will be processed through our AI pipeline to remove the background 
                and apply a horizontal flip.
              </p>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              {[
                { step: '01', label: 'Remove background', desc: 'AI-powered extraction' },
                { step: '02', label: 'Flip horizontally', desc: 'Mirror transformation' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-center gap-4 p-4 rounded-xl bg-void-800/30 border border-void-700/30"
                >
                  <span className="text-xs font-mono font-medium text-gold-500 bg-gold-500/10 px-2 py-1 rounded">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-void-200">{item.label}</p>
                    <p className="text-xs text-void-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={onTransform}
              disabled={isTransforming}
              className={`
                btn-primary flex items-center justify-center gap-3 w-full lg:w-auto
                ${isTransforming ? 'opacity-70 cursor-not-allowed' : ''}
              `}
            >
              {isTransforming ? (
                <>
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <SparklesSvg />
                  <span>Transform Image</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div
        {...getRootProps()}
        className={`
          relative panel p-12 sm:p-16 cursor-pointer
          transition-all duration-300 hover-glow
          ${isDragActive ? 'border-gold-500/50 shadow-glow-gold' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-void-600/50 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-void-600/50 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-void-600/50 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-void-600/50 rounded-br-lg" />

        <div className="relative flex flex-col items-center text-center">
          <motion.div
            animate={isDragActive ? { scale: 1.1, y: -8 } : { scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="mb-6"
          >
            <div className="relative">
              <div className={`
                absolute inset-0 rounded-2xl blur-xl transition-opacity duration-300
                ${isDragActive ? 'bg-gold-500/40 opacity-100' : 'bg-gold-500/20 opacity-50'}
              `} />
              <div className={`
                relative w-16 h-16 rounded-2xl flex items-center justify-center
                transition-all duration-300
                ${isDragActive 
                  ? 'bg-gradient-to-br from-gold-400 to-gold-600' 
                  : 'bg-void-800 border border-void-600/50'
                }
              `}>
                <CloudArrowUpIcon className={`
                  w-8 h-8 transition-colors duration-300
                  ${isDragActive ? 'text-void-950' : 'text-void-400'}
                `} />
              </div>
            </div>
          </motion.div>

          <h3 className="text-xl sm:text-2xl font-display font-semibold text-void-100 mb-3">
            {isDragActive ? 'Release to upload' : 'Drop your image here'}
          </h3>
          
          <p className="text-void-400 mb-6">
            or <span className="text-gold-500 hover:text-gold-400 transition-colors">browse files</span> from your computer
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            {['JPG', 'PNG', 'WebP'].map((format) => (
              <span
                key={format}
                className="px-3 py-1.5 rounded-md bg-void-800/50 border border-void-700/50 text-void-400 font-mono"
              >
                {format}
              </span>
            ))}
            <span className="text-void-600 mx-2">•</span>
            <span className="text-void-500">Max 12MB</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SparklesSvg() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 2a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 2zM10 15a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0110 15zM4.343 4.343a.75.75 0 011.061 0l1.06 1.06a.75.75 0 01-1.06 1.061l-1.06-1.06a.75.75 0 010-1.06zM13.536 13.536a.75.75 0 011.06 0l1.061 1.06a.75.75 0 01-1.06 1.061l-1.06-1.06a.75.75 0 010-1.061zM2 10a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 012 10zM15 10a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5A.75.75 0 0115 10zM4.343 15.657a.75.75 0 010-1.06l1.06-1.061a.75.75 0 111.061 1.06l-1.06 1.061a.75.75 0 01-1.061 0zM13.536 6.464a.75.75 0 010-1.06l1.06-1.061a.75.75 0 111.061 1.06l-1.06 1.061a.75.75 0 01-1.061 0z" />
    </svg>
  );
}
