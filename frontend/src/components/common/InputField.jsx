import React from 'react';

export const InputField = ({ label, id, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-600 dark:text-slate-450">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`px-4 py-2.5 bg-white/50 dark:bg-slate-900/45 border ${
          error ? 'border-red-500 focus:ring-red-500/25' : 'border-slate-200 dark:border-slate-800 focus:ring-emerald-500/20'
        } rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 backdrop-blur-sm transition-all duration-200`}
        {...props}
      />
      {error && <span className="text-xs text-red-500 font-medium mt-0.5">{error}</span>}
    </div>
  );
};

export default InputField;
