import React, { useContext } from 'react';
import { Star, MapPin } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTemperature } from '../../utils/unitConverter.js';
import { formatDateTime } from '../../utils/formatDate.js';
import { getWeatherCondition } from '../../utils/weatherCodeMap.js';
import AnimatedWeatherBackground from './AnimatedWeatherBackground.jsx';

export const CurrentWeatherCard = () => {
  const { weatherData, unit, favorites, addFav, removeFav } = useContext(WeatherContext);

  if (!weatherData) return null;

  const { cityName, country, current, lat, lon } = weatherData;
  const isFav = favorites.some(f => f.cityName.toLowerCase() === cityName.toLowerCase());
  const favoriteItem = favorites.find(f => f.cityName.toLowerCase() === cityName.toLowerCase());

  const temp = current.main.temp;
  const feelsLike = current.main.feels_like;
  const tempMin = current.main.temp_min;
  const tempMax = current.main.temp_max;
  const weather = current.weather[0];
  const dt = current.dt;

  const condition = getWeatherCondition(weather.id, weather.icon);
  const IconComponent = condition.icon;

  const handleFavoriteClick = () => {
    if (isFav) {
      removeFav(favoriteItem._id);
    } else {
      addFav({ cityName, lat, lon, country });
    }
  };

  return (
    <div className={`relative glass-card p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden bg-gradient-to-br ${condition.bgGradient} bg-opacity-25 dark:bg-opacity-15`}>
      {/* Background SVG Animation Particles */}
      <AnimatedWeatherBackground condition={condition.animName} />

      <div className="relative z-10 flex-1 flex flex-col gap-2 text-center md:text-left w-full">
        <div className="flex items-center justify-between md:justify-start gap-4">
          <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-100 font-extrabold text-2xl">
            <MapPin className="w-5 h-5 text-emerald-600 dark:text-emerald-450" />
            <h2>{cityName}</h2>
            <span className="text-xs font-semibold px-2 py-0.5 bg-white/40 dark:bg-slate-800/40 border border-white/20 dark:border-slate-700/20 rounded-md">
              {country}
            </span>
          </div>
          
          <button
            onClick={handleFavoriteClick}
            className="p-2 rounded-xl bg-white/35 hover:bg-white/50 dark:bg-slate-900/30 dark:hover:bg-slate-900/50 border border-white/10 transition-all text-slate-700 dark:text-slate-350 hover:scale-105 active:scale-95"
            title={isFav ? 'Remove from bookmarks' : 'Add to bookmarks'}
          >
            <Star className={`w-5 h-5 ${isFav ? 'text-amber-500 fill-amber-500' : 'text-slate-500 dark:text-slate-400'}`} />
          </button>
        </div>

        <p className="text-xs font-medium text-slate-500 dark:text-slate-450">
          Observed: {formatDateTime(dt)}
        </p>

        <div className="flex items-end justify-center md:justify-start gap-3 mt-4">
          <h1 className="text-6xl md:text-7xl font-extrabold text-slate-850 dark:text-slate-50 tracking-tighter">
            {formatTemperature(temp, unit)}
          </h1>
          <div className="flex flex-col text-left gap-0.5 text-xs font-semibold text-slate-500 dark:text-slate-450 mb-1">
            <span>Feels like {formatTemperature(feelsLike, unit)}</span>
            <span className="flex gap-2 font-medium">
              <span className="text-red-500">H: {formatTemperature(tempMax, unit)}</span>
              <span className="text-blue-500">L: {formatTemperature(tempMin, unit)}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center bg-white/20 dark:bg-slate-950/20 border border-white/10 backdrop-blur-sm p-6 rounded-2xl w-full md:w-48 shadow-lg">
        <IconComponent className={`w-14 h-14 ${condition.colorClass} drop-shadow-md animate-pulse`} />
        <span className="text-base font-bold text-slate-800 dark:text-slate-100 capitalize">
          {weather.description}
        </span>
        <span className="text-[10px] text-slate-500 dark:text-slate-450 font-bold uppercase tracking-wider">
          Condition
        </span>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
