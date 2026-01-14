import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  message: string;
  type: ToastType;
  isVisible: boolean;
  onClose: () => void;
}

export function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const config = {
    success: {
      icon: CheckCircleIcon,
      bg: 'bg-jade-500/10',
      border: 'border-jade-500/30',
      iconColor: 'text-jade-400',
      glow: 'shadow-glow-jade',
    },
    error: {
      icon: XCircleIcon,
      bg: 'bg-ember-500/10',
      border: 'border-ember-500/30',
      iconColor: 'text-ember-400',
      glow: '',
    },
    info: {
      icon: InformationCircleIcon,
      bg: 'bg-electric-500/10',
      border: 'border-electric-500/30',
      iconColor: 'text-electric-400',
      glow: '',
    },
  };

  const { icon: Icon, bg, border, iconColor } = config[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className="fixed top-6 left-1/2 z-50"
        >
          <div className={`
            flex items-center gap-3 px-5 py-3.5 rounded-xl
            backdrop-blur-xl ${bg} border ${border}
            shadow-lg
          `}>
            <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0`} />
            <span className="text-sm font-medium text-void-100">{message}</span>
            <button
              onClick={onClose}
              className="ml-1 p-1 rounded-md hover:bg-void-700/50 transition-colors"
            >
              <XMarkIcon className="w-4 h-4 text-void-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
