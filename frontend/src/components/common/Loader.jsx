import React from 'react';

export const Loader = ({ fullScreen = false }) => {
  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="relative w-12 h-12">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-200 dark:border-slate-800 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-450 animate-pulse">Updating weather data...</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md z-[9999] flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return <div className="p-12 flex items-center justify-center w-full">{spinner}</div>;
};

export default Loader;
