import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Clock, Droplets } from 'lucide-react';
import Card from '../ui/Card.jsx';
import { slideUp } from '../../animations/motionVariants.js';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTemperature } from '../../utils/unitConverter.js';
import { formatTime } from '../../utils/formatDate.js';
import { getWeatherCondition } from '../../utils/weatherCodeMap.js';

export const HourlyForecast = () => {
  const { weatherData, unit } = useContext(WeatherContext);

  if (!weatherData) return null;

  // Filter the first 8 items (representing 24 hours)
  const hourlyData = weatherData.forecast.list.slice(0, 8);

  return (
    <motion.div variants={slideUp} initial="hidden" animate="visible">
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-white/30 dark:border-slate-700/30 pb-4">
        <Clock className="w-5 h-5 text-sky-500" />
        <h3 className="section-title">Hourly Forecast</h3>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scroll-smooth">
        {hourlyData.map((item) => {
          const dt = item.dt;
          const temp = item.main.temp;
          const humidity = item.main.humidity;
          const weather = item.weather[0];
          const condition = getWeatherCondition(weather.id, weather.icon);
          const IconComponent = condition.icon;

          return (
            <div
              key={dt}
              className="flex flex-col items-center gap-2 min-w-[85px] p-3.5 rounded-2xl bg-white/20 dark:bg-slate-900/20 border border-slate-200/20 dark:border-slate-800/10 text-center hover:bg-white/40 dark:hover:bg-slate-900/40 transition-colors"
            >
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-450 uppercase">
                {formatTime(dt)}
              </span>
              <IconComponent className={`w-8 h-8 ${condition.colorClass} my-0.5`} />
              <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                {formatTemperature(temp, unit)}
              </span>
              <span className="flex items-center gap-0.5 text-[9px] text-blue-500 dark:text-blue-400 font-bold">
                <Droplets className="w-2.5 h-2.5" />
                {humidity}%
              </span>
            </div>
          );
        })}
      </div>
    </Card>
    </motion.div>
  );
};

export default HourlyForecast;
