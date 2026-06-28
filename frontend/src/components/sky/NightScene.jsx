import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const NightScene = () => {
  const stars = useMemo(
    () => Array.from({ length: 50 }, (_, i) => ({
      id: i,
      top: `${(i * 7.3) % 80}%`,
      left: `${(i * 11.7) % 95}%`,
      delay: `${(i * 0.3) % 4}s`,
      size: 1 + (i % 3),
    })),
    []
  );

  return (
    <>
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: s.delay }}
        />
      ))}
      <motion.div
        className="absolute top-20 right-[20%] w-16 h-16 rounded-full bg-slate-200/90 animate-moon-glow"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </>
  );
};

export default NightScene;
