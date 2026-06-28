import React from 'react';
import { motion } from 'framer-motion';

const SunriseScene = () => (
  <>
    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-sunny-500/30 via-orange-300/20 to-transparent animate-gradient-shift" />
    <motion.div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-sunny-400/40 blur-2xl animate-sun-ray" />
    <div className="absolute top-24 right-[20%] w-28 h-8 bg-white/30 rounded-full blur-sm animate-drift-cloud" />
  </>
);

export default SunriseScene;
