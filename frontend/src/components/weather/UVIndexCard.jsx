import React, { useContext } from 'react';
import { Sun, AlertTriangle } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';

export const UVIndexCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData) return null;

  const uv = weatherData.uvIndex !== undefined ? weatherData.uvIndex : 3;

  const getUvLevel = (val) => {
    if (val <= 2) return { label: 'Low', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25', advice: 'Low danger. Wear sunglasses on bright days.' };
    if (val <= 5) return { label: 'Moderate', color: 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/25', advice: 'Wear sunscreen SPF 30+. Seek shade near midday.' };
    if (val <= 7) return { label: 'High', color: 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/25', advice: 'High risk. Wear a wide-brim hat, sunglasses, and SPF 30+.' };
    if (val <= 10) return { label: 'Very High', color: 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25', advice: 'Very high danger. Avoid sun exposure between 10 AM and 4 PM.' };
    return { label: 'Extreme', color: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25', advice: 'Extreme risk. Protect skin and eyes. Burn can occur in minutes.' };
  };

  const level = getUvLevel(uv);

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-glass-border pb-3">
        <Sun className="w-5 h-5 text-text-muted" />
        <h3 className="section-title">UV Index</h3>
      </div>

      <div className="flex flex-col gap-4 justify-between flex-1">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-text-primary">{uv}</span>
            <span className="text-[10px] text-text-label font-bold uppercase tracking-wider">UV Exposure</span>
          </div>
          <span className={`px-4 py-1.5 rounded-full border text-xs font-bold ${level.color}`}>
            {level.label}
          </span>
        </div>

        <div className="flex items-start gap-2.5 p-3.5 bg-white/40 dark:bg-slate-900/40 border border-white/20 dark:border-slate-800/30 rounded-2xl">
          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-text-secondary font-semibold leading-relaxed">
            {level.advice}
          </p>
        </div>
      </div>
    </div>
  );
};

export default UVIndexCard;
