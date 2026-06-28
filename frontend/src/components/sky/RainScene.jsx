import React, { useMemo } from 'react';

const RainScene = () => {
  const drops = useMemo(
    () => Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${(i * 2.5) % 100}%`,
      delay: `${(i * 0.15) % 2}s`,
      duration: `${0.8 + (i % 5) * 0.2}s`,
    })),
    []
  );

  return (
    <>
      {drops.map((d) => (
        <div
          key={d.id}
          className="absolute top-0 w-px h-8 bg-gradient-to-b from-transparent to-weather-rain/60 animate-rain"
          style={{ left: d.left, animationDelay: d.delay, animationDuration: d.duration }}
        />
      ))}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-weather-rain/10 to-transparent" />
    </>
  );
};

export default RainScene;
