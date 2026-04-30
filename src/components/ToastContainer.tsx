import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToastStore } from '../store/useToastStore';
import type { ToastType } from '../store/useToastStore';

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="w-5 h-5 text-secondary" />,
  error: <AlertCircle className="w-5 h-5 text-accent" />,
  info: <Info className="w-5 h-5 text-primary" />,
};

const colors: Record<ToastType, string> = {
  success: 'border-secondary/20 bg-secondary/5',
  error: 'border-accent/20 bg-accent/5',
  info: 'border-primary/20 bg-primary/5',
};

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed top-6 right-6 z-[10000] flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className={`flex items-center gap-3 px-4 py-3 min-w-[300px] bg-white border rounded-xl shadow-premium ${colors[toast.type]}`}
          >
            {icons[toast.type]}
            <p className="flex-1 text-sm font-medium text-dark">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:bg-black/5 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-muted" />
            </button>
            <motion.div
              className={`absolute bottom-0 left-0 h-[2px] ${toast.type === 'success' ? 'bg-secondary' : toast.type === 'error' ? 'bg-accent' : 'bg-primary'}`}
              initial={{ width: '100%' }}
              animate={{ width: 0 }}
              transition={{ duration: 4, ease: 'linear' }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
