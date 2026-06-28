import React from 'react';
import { motion } from 'framer-motion';
import { getWeatherCondition } from '../../utils/weatherCodeMap.js';
import { cn } from '../../utils/cn.js';

/** Lucide weather icon with subtle floating animation */
const AnimatedWeatherIcon = ({ weatherId, iconCode, size = 'lg', className }) => {
  const condition = getWeatherCondition(weatherId, iconCode);
  const Icon = condition.icon;

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  };

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className={cn('flex items-center justify-center', className)}
    >
      <Icon className={cn(sizes[size], 'text-sunny-500 drop-shadow-glow')} strokeWidth={1.5} />
    </motion.div>
  );
};

export default AnimatedWeatherIcon;
