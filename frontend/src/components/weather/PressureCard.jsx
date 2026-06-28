import React, { useContext } from 'react';
import { Gauge } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';

export const PressureCard = () => {
  const { weatherData } = useContext(WeatherContext);
  if (!weatherData) return null;

  const pressure = weatherData.current.main.pressure;
  const hpa = pressure;
  const inHg = (hpa * 0.02953).toFixed(2);

  const getStatus = (p) => {
    if (p < 1009) return { label: 'Low', desc: 'Low pressure. Expect unstable or stormy weather.', color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25' };
    if (p <= 1022) return { label: 'Normal', desc: 'Normal pressure. Generally stable conditions.', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25' };
    return { label: 'High', desc: 'High pressure. Clear and settled weather likely.', color: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25' };
  };

  const status = getStatus(pressure);

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-glass-border pb-3">
        <Gauge className="w-5 h-5 text-text-muted" />
        <h3 className="section-title">Pressure</h3>
      </div>
      <div className="flex flex-col gap-4 flex-1 justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-text-primary">
              {hpa} <span className="text-xl font-bold text-text-muted">hPa</span>
            </span>
            <span className="text-[10px] text-text-label font-bold uppercase tracking-wider">{inHg} inHg</span>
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
export default PressureCard;
