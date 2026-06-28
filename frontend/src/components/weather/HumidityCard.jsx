import React, { useContext } from 'react';
import { Droplets } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { motion } from 'framer-motion';

export const HumidityCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData) return null;

  const humidity = weatherData.current.main.humidity;

  const getComfortLevel = (h) => {
    if (h < 30) return { label: 'Low', desc: 'Air is dry. May cause skin irritation.' };
    if (h <= 60) return { label: 'Comfortable', desc: 'Ideal humidity level for comfort.' };
    if (h <= 80) return { label: 'Humid', desc: 'Feels muggy and slightly uncomfortable.' };
    return { label: 'Very Humid', desc: 'High moisture. Sweating is less effective.' };
  };

  const comfort = getComfortLevel(humidity);

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-glass-border pb-3">
        <Droplets className="w-5 h-5 text-text-muted" />
        <h3 className="section-title">Humidity</h3>
      </div>

      <div className="flex flex-col gap-4 flex-1 justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-text-primary">{humidity}<span className="text-2xl font-bold text-text-muted">%</span></span>
            <span className="text-[10px] text-text-label font-bold uppercase tracking-wider">Moisture</span>
          </div>
          <span className="px-4 py-1.5 rounded-full border text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25">
            {comfort.label}
          </span>
        </div>

        <div className="relative w-full h-2 bg-cloud-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${humidity}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full"
          />
        </div>

        <p className="text-sm text-text-secondary font-semibold leading-relaxed">
          {comfort.desc}
        </p>
      </div>
    </div>
  );
};

export default HumidityCard;
