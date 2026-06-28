import React, { useContext } from 'react';
import { Calendar } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTemperature } from '../../utils/unitConverter.js';
import { getDayName, formatDate } from '../../utils/formatDate.js';
import { getWeatherCondition } from '../../utils/weatherCodeMap.js';

export const DailyForecast = () => {
  const { weatherData, unit } = useContext(WeatherContext);

  if (!weatherData) return null;

  // Aggregate 3-hourly intervals into 5-day datasets
  const getDailyForecasts = () => {
    const list = weatherData.forecast.list;
    const dailyMap = {};

    list.forEach((item) => {
      const dateStr = new Date(item.dt * 1000).toDateString();
      if (!dailyMap[dateStr]) {
        dailyMap[dateStr] = {
          temps: [],
          conditions: [],
          dt: item.dt
        };
      }
      dailyMap[dateStr].temps.push(item.main.temp);
      dailyMap[dateStr].conditions.push(item);
    });

    return Object.values(dailyMap).map((day) => {
      const maxTemp = Math.max(...day.temps);
      const minTemp = Math.min(...day.temps);
      const midIdx = Math.floor(day.conditions.length / 2);
      const representationalItem = day.conditions[midIdx] || day.conditions[0];

      return {
        dt: day.dt,
        maxTemp,
        minTemp,
        weather: representationalItem.weather[0]
      };
    }).slice(0, 5);
  };

  const dailyForecasts = getDailyForecasts();

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <Calendar className="w-5 h-5 text-slate-500" />
        <h3 className="font-bold text-slate-800 dark:text-slate-200 font-sans">5-Day Forecast</h3>
      </div>

      <div className="flex flex-col gap-2">
        {dailyForecasts.map((day) => {
          const condition = getWeatherCondition(day.weather.id, day.weather.icon);
          const IconComponent = condition.icon;

          return (
            <div
              key={day.dt}
              className="flex items-center justify-between p-3 rounded-2xl bg-white/20 dark:bg-slate-900/20 border border-slate-200/20 dark:border-slate-800/10 hover:bg-white/40 dark:hover:bg-slate-900/40 transition-colors"
            >
              <div className="flex flex-col gap-0.5 min-w-[70px]">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {getDayName(day.dt)}
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {formatDate(day.dt)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <IconComponent className={`w-7 h-7 ${condition.colorClass}`} />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 capitalize hidden sm:inline w-24">
                  {day.weather.description}
                </span>
              </div>

              <div className="flex items-center gap-3 font-semibold text-sm">
                <span className="text-red-505 dark:text-red-400">{formatTemperature(day.maxTemp, unit)}</span>
                <span className="text-slate-305 dark:text-slate-700">|</span>
                <span className="text-blue-500 dark:text-blue-400">{formatTemperature(day.minTemp, unit)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
