import React from 'react';

export const AnimatedWeatherBackground = ({ condition = 'sunny' }) => {
  // Render rain droplets
  const renderRain = () => {
    return Array.from({ length: 25 }).map((_, i) => {
      const left = `${Math.random() * 100}%`;
      const animationDelay = `${Math.random() * 2}s`;
      const animationDuration = `${0.8 + Math.random() * 0.8}s`;
      return (
        <div
          key={i}
          className="absolute rain-drop bg-sky-200/50 w-[1.5px] h-[25px] rounded-full"
          style={{ left, animationDelay, animationDuration, top: '-25px' }}
        />
      );
    });
  };

  // Render snowflakes
  const renderSnow = () => {
    return Array.from({ length: 25 }).map((_, i) => {
      const left = `${Math.random() * 100}%`;
      const size = `${3 + Math.random() * 4}px`;
      const animationDelay = `${Math.random() * 4}s`;
      const animationDuration = `${2.5 + Math.random() * 2}s`;
      return (
        <div
          key={i}
          className="absolute snow-flake bg-white/80 rounded-full"
          style={{
            left,
            width: size,
            height: size,
            animationDelay,
            animationDuration,
            top: '-15px'
          }}
        />
      );
    });
  };

  // Render night stars
  const renderStars = () => {
    return Array.from({ length: 30 }).map((_, i) => {
      const left = `${Math.random() * 100}%`;
      const top = `${Math.random() * 75}%`;
      const size = `${1 + Math.random() * 1.5}px`;
      const delay = `${Math.random() * 5}s`;
      return (
        <div
          key={i}
          className="absolute rounded-full bg-white/70 animate-pulse"
          style={{
            left,
            top,
            width: size,
            height: size,
            animationDelay: delay,
            animationDuration: '3s'
          }}
        />
      );
    });
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 rounded-3xl">
      {/* Sunny Theme */}
      {condition === 'sunny' && (
        <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/5 via-amber-300/10 to-orange-400/10">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-amber-400/10 dark:bg-amber-400/5 rounded-full blur-3xl animate-sun-glow" />
          <div className="absolute top-12 right-12 w-24 h-24 bg-amber-400/20 dark:bg-amber-400/10 border border-amber-300/30 rounded-full shadow-2xl animate-sun-spin" />
        </div>
      )}

      {/* Night Theme */}
      {condition === 'clear-night' && (
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 to-slate-950/15">
          {renderStars()}
          <div className="absolute top-12 right-12 w-16 h-16 bg-indigo-150/10 rounded-full shadow-lg border border-indigo-200/10 flex items-center justify-center">
            <div className="w-12 h-12 bg-slate-950/5 rounded-full translate-x-2 -translate-y-2" />
          </div>
        </div>
      )}

      {/* Cloudy Theme */}
      {condition === 'cloudy' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-200/5 to-slate-400/10">
          <div className="absolute top-10 left-10 w-48 h-16 bg-white/20 dark:bg-slate-800/10 rounded-full blur-md animate-cloud-slow" />
          <div className="absolute top-20 right-20 w-64 h-24 bg-white/10 dark:bg-slate-700/15 rounded-full blur-lg animate-cloud-fast" />
        </div>
      )}

      {/* Rainy Theme */}
      {condition === 'rainy' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-700/5 to-slate-900/15">
          <div className="absolute top-6 left-10 w-72 h-16 bg-slate-500/15 rounded-full blur-md animate-cloud-slow" />
          <div className="absolute top-16 right-5 w-80 h-20 bg-slate-600/15 rounded-full blur-md animate-cloud-fast" />
          {renderRain()}
        </div>
      )}

      {/* Snowy Theme */}
      {condition === 'snowy' && (
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/5 to-blue-800/10">
          <div className="absolute top-8 left-1/4 w-60 h-16 bg-white/25 dark:bg-slate-800/10 rounded-full blur-md animate-cloud-slow" />
          {renderSnow()}
        </div>
      )}

      {/* Thunderstorm Theme */}
      {condition === 'thunderstorm' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800/5 to-indigo-950/15 lightning-flash">
          <div className="absolute top-5 left-10 w-72 h-16 bg-slate-600/25 rounded-full blur-md animate-cloud-slow" />
          <div className="absolute top-16 right-5 w-80 h-20 bg-indigo-950/25 rounded-full blur-md animate-cloud-fast" />
          {renderRain()}
          <div className="absolute inset-0 bg-white/20 lightning-flash" />
        </div>
      )}
    </div>
  );
};

export default AnimatedWeatherBackground;
