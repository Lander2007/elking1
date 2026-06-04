import * as React from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useUIStore } from '../../store/uiStore';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  anchor?: 'left' | 'right';
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  children,
  anchor = 'right',
  className
}) => {
  const language = useUIStore((state) => state.language);
  const isRTL = language === 'ar';

  // Adjust anchor automatically based on RTL language
  const resolvedAnchor = React.useMemo(() => {
    if (isRTL) {
      return anchor === 'right' ? 'left' : 'right';
    }
    return anchor;
  }, [anchor, isRTL]);

  // Listen for Escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  // Framer Motion slide variants
  const slideVariants: Variants = {
    hidden: {
      x: resolvedAnchor === 'right' ? '100%' : '-100%'
    },
    visible: {
      x: 0,
      transition: { type: 'spring' as const, damping: 25, stiffness: 200 }
    },
    exit: {
      x: resolvedAnchor === 'right' ? '100%' : '-100%',
      transition: { ease: 'easeInOut' as const, duration: 0.3 }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-primary/60 dark:bg-black/80 backdrop-blur-sm"
          />

          {/* Drawer container */}
          <motion.div
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed top-0 bottom-0 z-10 w-full max-w-md bg-white dark:bg-brand-surface-dark shadow-card-hover border-slate-100 dark:border-white/5 flex flex-col h-full",
              resolvedAnchor === 'right' ? "right-0 border-l" : "left-0 border-r",
              className
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
              <h3 className="text-md font-bold text-brand-primary dark:text-white uppercase tracking-wider">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-slate-400 hover:text-brand-primary hover:bg-slate-100 dark:hover:bg-white/5 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
