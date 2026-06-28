import React from 'react';

export const SkeletonCard = ({ className = '' }) => {
  return (
    <div className={`glass-card p-6 w-full animate-pulse flex flex-col gap-4 ${className}`}>
      <div className="h-6 w-1/3 bg-slate-250 dark:bg-slate-800 rounded"></div>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-slate-250 dark:bg-slate-800 rounded-full"></div>
        <div className="flex-1 flex flex-col gap-2">
          <div className="h-8 w-24 bg-slate-250 dark:bg-slate-800 rounded"></div>
          <div className="h-4 w-32 bg-slate-250 dark:bg-slate-800 rounded"></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-2">
        <div className="h-4 bg-slate-250 dark:bg-slate-800 rounded"></div>
        <div className="h-4 bg-slate-250 dark:bg-slate-800 rounded"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
