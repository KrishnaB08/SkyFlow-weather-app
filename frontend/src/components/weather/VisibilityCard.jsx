import React, { useContext } from 'react';
import { Eye } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';

export const VisibilityCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData) return null;

  const visibilityMeters = weatherData.current.visibility || 10000;
  const visibilityKm = visibilityMeters / 1000;

  const getVisibilityStatus = (km) => {
    if (km >= 10) return { label: 'Excellent', desc: 'Clear view. Perfect visibility.', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25' };
    if (km >= 3) return { label: 'Moderate', desc: 'Moderate view. Slight haze/fog present.', color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25' };
    return { label: 'Poor', desc: 'Poor view. Dense fog or heavy precipitation.', color: 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25' };
  };

  const status = getVisibilityStatus(visibilityKm);

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-glass-border pb-3">
        <Eye className="w-5 h-5 text-text-muted" />
        <h3 className="section-title">Visibility</h3>
      </div>

      <div className="flex flex-col gap-4 flex-1 justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-text-primary">
              {visibilityKm.toFixed(1)} <span className="text-xl font-bold text-text-muted">km</span>
            </span>
            <span className="text-[10px] text-text-label font-bold uppercase tracking-wider">Distance</span>
          </div>
          <span className={`px-4 py-1.5 rounded-full border text-xs font-bold ${status.color}`}>
            {status.label}
          </span>
        </div>
        <p className="text-sm text-text-secondary font-semibold leading-relaxed">
          {status.desc}
        </p>
      </div>
    </div>
  );
};

export default VisibilityCard;
