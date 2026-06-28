import React, { useMemo } from 'react';

const SnowScene = () => {
  const flakes = useMemo(
    () => Array.from({ length: 35 }, (_, i) => ({
      id: i,
      left: `${(i * 2.9) % 100}%`,
      delay: `${(i * 0.2) % 3}s`,
      size: 3 + (i % 4),
    })),
    []
  );

  return (
    <>
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
      {flakes.map((f) => (
        <div
          key={f.id}
          className="absolute top-0 rounded-full bg-white/80 animate-snow"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            animationDelay: f.delay,
          }}
        />
      ))}
    </>
  );
};

export default SnowScene;
