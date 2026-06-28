import React from 'react';
import { cn } from '../../utils/cn.js';

const InputField = ({ label, id, error, className, ...props }) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label htmlFor={id} className="text-sm font-medium text-text-secondary">
        {label}
      </label>
    )}
    <input
      id={id}
      className={cn(
        'w-full px-4 py-3 rounded-2xl text-sm text-text-primary placeholder:text-text-muted',
        'bg-white/70 dark:bg-slate-900/50 border border-cloud-200/80 dark:border-slate-700/50',
        'backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-sunny-400/30 focus:border-sunny-400/50',
        'transition-all duration-200',
        error && 'border-weather-danger/50 focus:ring-weather-danger/20',
        className
      )}
      {...props}
    />
    {error && <span className="text-xs text-weather-danger font-medium">{error}</span>}
  </div>
);

export default InputField;
