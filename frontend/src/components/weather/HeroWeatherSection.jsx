import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Droplets, Wind, Gauge, Sunrise, Sunset } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTemperature, formatWindSpeed } from '../../utils/unitConverter.js';
import { formatDateTime, formatTime } from '../../utils/formatDate.js';
import AnimatedWeatherIcon from './AnimatedWeatherIcon.jsx';
import Card from '../ui/Card.jsx';
import { slideUp } from '../../animations/motionVariants.js';

const StatPill = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/40 dark:bg-slate-900/30 border border-white/30 dark:border-slate-700/30">
    <Icon className="w-4 h-4 text-sky-500 flex-shrink-0" />
    <div className="flex flex-col min-w-0">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">{label}</span>
      <span className="text-sm font-bold text-text-primary truncate">{value}</span>
    </div>
  </div>
);

/** Large hero section — the emotional centerpiece of the home page */
const HeroWeatherSection = () => {
  const { weatherData, unit, favorites, addFav, removeFav } = useContext(WeatherContext);
  if (!weatherData) return null;

  const { cityName, country, current, lat, lon } = weatherData;
  const weather = current.weather[0];
  const isFav = favorites.some((f) => f.cityName.toLowerCase() === cityName.toLowerCase());
  const favoriteItem = favorites.find((f) => f.cityName.toLowerCase() === cityName.toLowerCase());

  const handleFavorite = () => {
    if (isFav) removeFav(favoriteItem._id);
    else addFav({ cityName, lat, lon, country });
  };

  return (
    <motion.div variants={slideUp} initial="hidden" animate="visible">
      <Card className="p-8 md:p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sunny-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-500" />
                <h1 className="text-2xl md:text-3xl font-bold text-text-primary">{cityName}</h1>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-lg bg-white/50 dark:bg-slate-800/50 text-text-muted">
                  {country}
                </span>
              </div>
              <button
                onClick={handleFavorite}
                aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                className="p-2.5 rounded-xl bg-white/50 dark:bg-slate-900/40 border border-white/30 hover:scale-105 transition-transform"
              >
                <Star className={`w-5 h-5 ${isFav ? 'text-sunny-500 fill-sunny-500' : 'text-text-muted'}`} />
              </button>
            </div>

            <p className="text-xs text-text-muted font-medium">
              Updated {formatDateTime(current.dt)}
            </p>

            <div className="flex items-end gap-4 mt-2">
              <motion.span
                key={current.main.temp}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-7xl md:text-8xl font-bold text-text-primary tracking-tighter leading-none"
              >
                {formatTemperature(current.main.temp, unit)}
              </motion.span>
              <div className="flex flex-col gap-1 pb-2 text-sm text-text-secondary">
                <span>Feels like {formatTemperature(current.main.feels_like, unit)}</span>
                <span className="capitalize font-medium">{weather.description}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6">
            <AnimatedWeatherIcon weatherId={weather.id} iconCode={weather.icon} size="xl" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8 pt-8 border-t border-white/30 dark:border-slate-700/30">
          <StatPill icon={Droplets} label="Humidity" value={`${current.main.humidity}%`} />
          <StatPill icon={Wind} label="Wind" value={formatWindSpeed(current.wind.speed)} />
          <StatPill icon={Gauge} label="Pressure" value={`${current.main.pressure} hPa`} />
          <StatPill icon={Sunrise} label="Sunrise" value={formatTime(current.sys.sunrise)} />
          <StatPill icon={Sunset} label="Sunset" value={formatTime(current.sys.sunset)} />
          <StatPill
            icon={Wind}
            label="Visibility"
            value={current.visibility ? `${(current.visibility / 1000).toFixed(1)} km` : 'N/A'}
          />
        </div>
      </Card>
    </motion.div>
  );
};

export default HeroWeatherSection;
