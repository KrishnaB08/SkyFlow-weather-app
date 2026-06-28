import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { WeatherContext } from '../context/WeatherContext.jsx';
import SearchBar from '../components/search/SearchBar.jsx';
import HeroWeatherSection from '../components/weather/HeroWeatherSection.jsx';
import HourlyForecast from '../components/weather/HourlyForecast.jsx';
import DailyForecast from '../components/weather/DailyForecast.jsx';
import UVIndexCard from '../components/weather/UVIndexCard.jsx';
import AirQualityCard from '../components/weather/AirQualityCard.jsx';
import HumidityCard from '../components/weather/HumidityCard.jsx';
import WindCard from '../components/weather/WindCard.jsx';
import SunMoonCard from '../components/weather/SunMoonCard.jsx';
import PressureCard from '../components/weather/PressureCard.jsx';
import VisibilityCard from '../components/weather/VisibilityCard.jsx';
import WeatherAlertCard from '../components/weather/WeatherAlertCard.jsx';
import UnifiedWeatherChart from '../components/charts/UnifiedWeatherChart.jsx';
import WeatherMap from '../components/map/WeatherMap.jsx';
import FavoriteCitiesList from '../components/search/FavoriteCitiesList.jsx';
import SearchHistoryList from '../components/search/SearchHistoryList.jsx';
import Loader from '../components/ui/Loader.jsx';
import { WeatherCardSkeleton, ForecastSkeleton } from '../components/ui/Skeleton.jsx';
import { staggerContainer } from '../animations/motionVariants.js';

const Home = () => {
  const { weatherData, loading, error } = useContext(WeatherContext);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Hero header — always visible */}
      <section className="text-center mb-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight mb-3"
        >
          The sky, <span className="text-sunny-500">beautifully</span> forecast
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-text-secondary text-base max-w-lg mx-auto mb-8"
        >
          A calm, premium weather experience that adapts to the sky above you.
        </motion.p>
        <SearchBar />
      </section>

      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 p-4 mb-6 rounded-2xl bg-weather-danger/10 border border-weather-danger/20 text-weather-danger text-sm font-medium max-w-2xl mx-auto"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </motion.div>
      )}

      {loading && (
        <div className="flex flex-col gap-6 mt-8">
          <WeatherCardSkeleton />
          <ForecastSkeleton />
        </div>
      )}

      {weatherData && !loading && (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 mt-8"
        >
          <HeroWeatherSection />

          <HourlyForecast />
          <DailyForecast />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <UVIndexCard />
            <AirQualityCard />
            <HumidityCard />
            <WindCard />
            <PressureCard />
            <VisibilityCard />
          </div>

          <SunMoonCard />
          <UnifiedWeatherChart />
          <WeatherMap />
          <WeatherAlertCard />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FavoriteCitiesList />
            <SearchHistoryList />
          </div>
        </motion.div>
      )}

      {!weatherData && !loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-16 text-center mt-8 max-w-lg mx-auto"
        >
          <p className="text-text-secondary text-sm leading-relaxed">
            Search for a city, use your location, or try voice search to begin your live sky experience.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Home;
