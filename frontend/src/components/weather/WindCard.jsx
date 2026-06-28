import React, { useContext } from 'react';
import { Wind, Compass } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatWindSpeed } from '../../utils/unitConverter.js';

export const WindCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData) return null;

  const wind = weatherData.current.wind;
  
  const getWindDirection = (deg) => {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(deg / 45) % 8];
  };

  const direction = getWindDirection(wind.deg);

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-glass-border pb-3">
        <Wind className="w-5 h-5 text-text-muted" />
        <h3 className="section-title">Wind</h3>
      </div>

      <div className="flex flex-col gap-4 flex-1 justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-text-primary">
              {wind.speed.toFixed(1)} <span className="text-xl font-bold text-text-muted">m/s</span>
            </span>
            <span className="text-[10px] text-text-label font-bold uppercase tracking-wider">Speed</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/25">
            <Compass className="w-4 h-4" style={{ transform: `rotate(${wind.deg}deg)` }} />
            <span>{direction}</span>
          </div>
        </div>

        {wind.gust && (
          <div className="flex justify-between items-center p-3 bg-white/20 dark:bg-slate-900/20 rounded-xl border border-glass-border">
            <span className="text-[10px] font-bold text-text-muted uppercase">Wind Gust</span>
            <span className="text-sm font-bold text-text-primary">{wind.gust.toFixed(1)} m/s</span>
          </div>
        )}
        
        {!wind.gust && (
          <p className="text-sm text-text-secondary font-semibold leading-relaxed">
            Steady breeze from the {direction}. No significant gusts detected.
          </p>
        )}
      </div>
    </div>
  );
};

export default WindCard;
