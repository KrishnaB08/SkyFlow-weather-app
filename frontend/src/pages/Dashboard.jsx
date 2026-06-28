import React, { useContext } from 'react';
import { BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext.jsx';
import { WeatherContext } from '../context/WeatherContext.jsx';
import DashboardStats from '../components/dashboard/DashboardStats.jsx';
import UnifiedWeatherChart from '../components/charts/UnifiedWeatherChart.jsx';
import FavoriteCitiesList from '../components/search/FavoriteCitiesList.jsx';
import SearchHistoryList from '../components/search/SearchHistoryList.jsx';
import Card from '../components/ui/Card.jsx';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { weatherData } = useContext(WeatherContext);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <BarChart2 className="w-7 h-7 text-sky-500" />
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        </div>
        <p className="text-text-secondary">
          Welcome back, <span className="font-semibold text-text-primary">{user?.username}</span>
        </p>
      </motion.div>

      <DashboardStats />

      {weatherData ? (
        <div className="w-full">
          <UnifiedWeatherChart />
        </div>
      ) : (
        <Card className="p-10 text-center text-text-secondary text-sm">
          Search for a city on the home page to unlock your analytics.
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FavoriteCitiesList />
        <SearchHistoryList />
      </div>
    </div>
  );
};

export default Dashboard;
