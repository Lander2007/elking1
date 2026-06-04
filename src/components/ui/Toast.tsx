import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

export const Toast: React.FC = () => {
  const { toast, clearToast } = useUIStore();

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500" />,
    info: <Info className="w-5 h-5 text-brand-accent" />
  };

  const borderColors = {
    success: 'border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/20',
    error: 'border-rose-500/20 bg-rose-50/50 dark:bg-rose-950/20',
    info: 'border-brand-accent/20 bg-blue-50/50 dark:bg-blue-950/20'
  };

  return (
    <div className="fixed bottom-5 right-5 left-5 md:left-auto md:right-5 z-[100] pointer-events-none flex flex-col items-end">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            className={`pointer-events-auto flex items-center gap-3.5 px-4 py-3.5 rounded-card border shadow-card-hover min-w-[280px] max-w-[400px] backdrop-blur-md ${borderColors[toast.type]}`}
          >
            <div>{icons[toast.type]}</div>
            <div className="flex-1 text-sm font-semibold text-brand-primary dark:text-white">
              {toast.message}
            </div>
            <button
              onClick={clearToast}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
