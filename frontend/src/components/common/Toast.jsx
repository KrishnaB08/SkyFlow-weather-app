import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-sky-500" />
  };

  const borderColors = {
    success: 'border-emerald-550/20',
    error: 'border-red-550/20',
    info: 'border-sky-550/20'
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[99999] flex items-center gap-3 px-4 py-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border ${borderColors[type]} rounded-xl shadow-xl animate-in slide-in-from-bottom-5 duration-250`}>
      {icons[type]}
      <span className="text-sm font-medium text-slate-800 dark:text-slate-150">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
