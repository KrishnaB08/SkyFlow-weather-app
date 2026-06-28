import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ fullScreen = false, message = 'Reading the sky…' }) => {
  const spinner = (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        className="w-10 h-10 rounded-full border-2 border-cloud-200 border-t-sunny-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <p className="text-sm font-medium text-text-muted">{message}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-sky-50/80 dark:bg-slate-950/80 backdrop-blur-md">
        {spinner}
      </div>
    );
  }

  return <div className="py-16 flex justify-center">{spinner}</div>;
};

export default Loader;
