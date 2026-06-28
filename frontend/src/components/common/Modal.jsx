import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Modal = ({ isOpen, onClose, title, children, className = '' }) => {
  useEffect(() => {
    const handleEscape = (e) => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
      <div className={`glass-panel w-full max-w-md p-6 rounded-2xl shadow-2xl relative flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-200 ${className}`}>
        <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
          <h3 className="text-lg font-semibold text-slate-850 dark:text-slate-100">{title}</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-150 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 mt-1">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
