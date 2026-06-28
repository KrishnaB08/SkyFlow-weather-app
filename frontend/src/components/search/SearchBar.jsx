import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Navigation, AlertCircle } from 'lucide-react';
import { useWeather } from '../../hooks/useWeather.js';
import { useGeolocation } from '../../hooks/useGeolocation.js';
import VoiceSearchButton from './VoiceSearchButton.jsx';
import Button from '../ui/Button.jsx';

const SearchBar = () => {
  const [city, setCity] = useState('');
  const { searchCity, searchCoords, loading } = useWeather();
  const { getCoordinates, coords, error: geoError, loading: geoLoading } = useGeolocation();

  useEffect(() => {
    if (coords) searchCoords(coords.lat, coords.lon);
  }, [coords]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      searchCity(city.trim());
      setCity('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full max-w-2xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" role="search" aria-label="Search for a city">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search any city…"
            aria-label="City name"
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-sm font-medium text-text-primary placeholder:text-text-muted bg-white/75 dark:bg-slate-900/50 border border-white/60 dark:border-slate-700/40 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-sunny-400/25 transition-all shadow-glass"
          />
        </div>

        <div className="flex gap-2">
          <VoiceSearchButton onSearch={(t) => searchCity(t)} />
          <button
            type="button"
            onClick={getCoordinates}
            disabled={geoLoading || loading}
            aria-label="Use current location"
            className="btn-secondary p-3.5 min-w-[48px]"
          >
            <Navigation className={`w-5 h-5 ${geoLoading ? 'animate-pulse text-sky-500' : ''}`} />
          </button>
          <Button type="submit" disabled={loading || !city.trim()} className="px-6">
            {loading ? 'Searching…' : 'Search'}
          </Button>
        </div>
      </form>

      {geoError && (
        <p className="flex items-center gap-1.5 mt-2 text-xs text-weather-danger font-medium px-1">
          <AlertCircle className="w-3.5 h-3.5" />
          {geoError}
        </p>
      )}
    </motion.div>
  );
};

export default SearchBar;
