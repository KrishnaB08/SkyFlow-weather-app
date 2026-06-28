import React, { useContext } from 'react';
import { Droplets, Wind, Eye, Thermometer } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatWindSpeed } from '../../utils/unitConverter.js';

export const WeatherDetailsGrid = () => {
  const { weatherData } = useContext(WeatherContext);
  if (!weatherData) return null;

  const { current } = weatherData;
  const humidity = current.main.humidity;
  const windSpeed = current.wind.speed;
  const windDeg = current.wind.deg;
  const clouds = current.clouds.all;
  const dewPoint = (current.main.temp - ((100 - humidity) / 5)).toFixed(1);

  const getWindDirection = (deg) => {
    const dirs = ['N','NE','E','SE','S','SW','W','NW'];
    return dirs[Math.round(deg / 45) % 8];
  };

  const stats = [
    { label: 'Humidity', value: `${humidity}%`, icon: Droplets, color: 'text-blue-500' },
    { label: 'Wind Speed', value: formatWindSpeed(windSpeed), icon: Wind, color: 'text-emerald-500' },
    { label: 'Wind Dir', value: getWindDirection(windDeg), icon: Wind, color: 'text-teal-500' },
    { label: 'Cloud Cover', value: `${clouds}%`, icon: Eye, color: 'text-slate-500' },
    { label: 'Dew Point', value: `${dewPoint}°C`, icon: Thermometer, color: 'text-cyan-500' },
    { label: 'Pressure', value: `${current.main.pressure} hPa`, icon: Thermometer, color: 'text-indigo-500' },
  ];

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <h3 className="font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-3">Weather Details</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 p-3.5 bg-white/20 dark:bg-slate-900/20 border border-slate-200/20 dark:border-slate-800/10 rounded-2xl hover:bg-white/40 dark:hover:bg-slate-900/40 transition-colors">
            <Icon className={`w-6 h-6 ${color} flex-shrink-0`} />
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider truncate">{label}</span>
              <span className="text-sm font-extrabold text-slate-850 dark:text-slate-100">{value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default WeatherDetailsGrid;
