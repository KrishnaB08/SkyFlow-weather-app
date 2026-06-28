import React, { useContext } from 'react';
import { Sunrise, Sunset } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTime } from '../../utils/formatDate.js';

export const SunMoonCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData) return null;

  const { current } = weatherData;
  const { sunrise, sunset } = current.sys;

  // Calculate daylight duration
  const daylightMs = (sunset - sunrise) * 1000;
  const daylightHours = Math.floor(daylightMs / (1000 * 60 * 60));
  const daylightMins = Math.floor((daylightMs % (1000 * 60 * 60)) / (1000 * 60));

  // Calculate daylight progress arc percentage
  const now = Date.now();
  const sunriseMs = sunrise * 1000;
  const sunsetMs = sunset * 1000;
  let progress = 0;
  if (now > sunriseMs && now < sunsetMs) {
    progress = ((now - sunriseMs) / (sunsetMs - sunriseMs)) * 100;
  } else if (now >= sunsetMs) {
    progress = 100;
  }

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <Sunrise className="w-5 h-5 text-slate-500" />
        <h3 className="font-bold text-slate-800 dark:text-slate-200 font-sans">Sunrise & Sunset</h3>
      </div>

      <div className="flex flex-col gap-4 flex-1 justify-between">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 p-3 bg-white/20 dark:bg-slate-900/20 border border-slate-200/20 dark:border-slate-800/10 rounded-2xl">
            <Sunrise className="w-8 h-8 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-450 uppercase">Sunrise</span>
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{formatTime(sunrise)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white/20 dark:bg-slate-900/20 border border-slate-200/20 dark:border-slate-800/10 rounded-2xl">
            <Sunset className="w-8 h-8 text-indigo-400" />
            <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-450 uppercase">Sunset</span>
              <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{formatTime(sunset)}</span>
            </div>
          </div>
        </div>

        {/* Daylight progress line */}
        <div className="flex flex-col gap-1.5 mt-2">
          <div className="flex justify-between text-[10px] text-slate-400 font-bold">
            <span>Daylight Duration</span>
            <span>{daylightHours}h {daylightMins}m</span>
          </div>
          <div className="relative w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="absolute h-full bg-gradient-to-r from-amber-400 to-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {progress > 0 && progress < 100 && (
            <span className="text-[9px] text-center text-slate-450 font-bold">
              Sun is currently at {Math.round(progress)}% of its daily arc
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SunMoonCard;
