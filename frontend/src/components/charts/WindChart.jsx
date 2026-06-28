import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTime } from '../../utils/formatDate.js';
import { baseChartOptions, chartColors } from '../../constants/chartDefaults.js';
import Card from '../ui/Card.jsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const WindChart = () => {
  const { weatherData } = useContext(WeatherContext);
  if (!weatherData) return null;

  const data = {
    labels: weatherData.forecast.list.slice(0, 12).map((item) => formatTime(item.dt)),
    datasets: [
      {
        label: 'Wind (m/s)',
        data: weatherData.forecast.list.slice(0, 12).map((item) => item.wind.speed.toFixed(1)),
        backgroundColor: chartColors.windFill,
        borderColor: chartColors.wind,
        borderWidth: 1.5,
        borderRadius: 8,
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
      <Card hover>
        <h3 className="section-title mb-6">Wind Speed</h3>
        <div className="h-[220px]">
          <Bar data={data} options={baseChartOptions} />
        </div>
      </Card>
    </motion.div>
  );
};

export default WindChart;
