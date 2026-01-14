import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownTrayIcon,
  TrashIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  LinkIcon,
} from '@heroicons/react/24/outline';
import { ImageRecord } from '../types';
import { api } from '../services/api';
import { formatDate, copyToClipboard } from '../utils';

interface ImageCardProps {
  image: ImageRecord;
  onDelete: () => void;
}

export function ImageCard({ image, onDelete }: ImageCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const imageUrl = api.getImageUrl(image.id);
  const shareableUrl = api.getShareableUrl(image.id);

  const handleCopy = async () => {
    const success = await copyToClipboard(shareableUrl);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await api.deleteImage(image.id);
      onDelete();
    } catch (err) {
      console.error('Failed to delete:', err);
      setIsDeleting(false);
    }
  };

  const statusConfig = {
    completed: { label: 'Ready', class: 'bg-jade-500/15 text-jade-400 border-jade-500/30' },
    processing: { label: 'Processing', class: 'bg-gold-500/15 text-gold-400 border-gold-500/30' },
    failed: { label: 'Failed', class: 'bg-ember-500/15 text-ember-400 border-ember-500/30' },
    pending: { label: 'Pending', class: 'bg-void-500/15 text-void-400 border-void-500/30' },
  };

  const status = statusConfig[image.status] || statusConfig.pending;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group panel overflow-hidden hover-glow"
    >
      <div className="relative aspect-square transparency-grid overflow-hidden">
        {image.status === 'completed' ? (
          <img
            src={imageUrl}
            alt={image.originalName}
            className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        ) : image.status === 'processing' ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gold-500/20 blur-xl rounded-full animate-glow-pulse" />
              <ArrowPathIcon className="relative w-10 h-10 text-gold-400 animate-spin" />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <ExclamationTriangleIcon className="w-10 h-10 text-ember-400" />
            <span className="text-sm text-ember-400">Processing failed</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-void-950 via-void-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {image.status === 'completed' && (
          <div className="absolute bottom-0 left-0 right-0 p-4 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <a
              href={imageUrl}
              download={`uplane-${image.id}.png`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-void-800/90 border border-void-600/50 text-void-200 text-sm font-medium hover:bg-void-700 hover:text-void-100 transition-colors"
            >
              <ArrowDownTrayIcon className="w-4 h-4" />
              Download
            </a>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2.5 rounded-lg bg-ember-500/10 border border-ember-500/30 text-ember-400 hover:bg-ember-500/20 transition-colors"
            >
              <TrashIcon className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${status.class}`}>
            {status.label}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-3 border-t border-void-700/30">
        <div>
          <h3 className="font-medium text-void-200 truncate text-sm" title={image.originalName}>
            {image.originalName}
          </h3>
          <p className="text-xs text-void-500 mt-0.5 font-mono">
            {formatDate(image.createdAt)}
          </p>
        </div>

        {image.status === 'completed' && (
          <button
            onClick={handleCopy}
            className="w-full flex items-center gap-3 p-3 rounded-lg bg-void-800/30 border border-void-700/30 hover:border-void-600/50 transition-colors group/copy"
          >
            <LinkIcon className="w-4 h-4 text-void-500 flex-shrink-0" />
            <span className="flex-1 text-left truncate text-xs text-void-500 font-mono">
              {image.id.slice(0, 8)}...{image.id.slice(-4)}
            </span>
            <span className={`text-xs font-medium transition-colors ${copied ? 'text-jade-400' : 'text-void-500 group-hover/copy:text-gold-400'}`}>
              {copied ? (
                <span className="flex items-center gap-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                  Copied
                </span>
              ) : (
                'Copy URL'
              )}
            </span>
          </button>
        )}

        {image.status === 'failed' && image.error && (
          <p className="text-xs text-ember-400 bg-ember-500/10 border border-ember-500/20 rounded-lg p-3">
            {image.error}
          </p>
        )}
      </div>

      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-950/90 backdrop-blur-sm"
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="panel p-6 max-w-sm w-full"
            >
              <div className="w-12 h-12 rounded-full bg-ember-500/10 border border-ember-500/30 flex items-center justify-center mx-auto mb-4">
                <TrashIcon className="w-6 h-6 text-ember-400" />
              </div>
              <h3 className="text-lg font-display font-semibold text-void-100 text-center mb-2">
                Delete this image?
              </h3>
              <p className="text-void-400 text-sm text-center mb-6">
                This action cannot be undone. The image and its URL will be permanently removed.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 px-6 py-3 rounded-xl font-semibold bg-ember-500 text-white hover:bg-ember-600 transition-colors disabled:opacity-50"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
