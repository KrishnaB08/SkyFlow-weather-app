import React from 'react';
import { motion } from 'framer-motion';

const SunnyScene = () => (
  <>
    <motion.div
      className="absolute -top-20 -right-10 w-72 h-72 rounded-full bg-sunny-400/30 blur-3xl animate-sun-ray"
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />
    <div className="absolute top-16 right-[15%] w-24 h-8 bg-white/50 rounded-full blur-sm animate-drift-cloud" />
    <div className="absolute top-32 left-[10%] w-32 h-10 bg-white/40 rounded-full blur-sm animate-drift-cloud-slow" />
    <div className="absolute top-48 right-[30%] w-20 h-6 bg-white/35 rounded-full blur-sm animate-drift-cloud" style={{ animationDelay: '-5s' }} />
  </>
);

export default SunnyScene;
