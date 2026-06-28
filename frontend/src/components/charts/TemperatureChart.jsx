import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { formatTime } from '../../utils/formatDate.js';
import { baseChartOptions, chartColors } from '../../constants/chartDefaults.js';
import Card from '../ui/Card.jsx';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const TemperatureChart = () => {
  const { weatherData, unit } = useContext(WeatherContext);
  if (!weatherData) return null;

  const toTemp = (t) => (unit === 'F' ? (t * 9) / 5 + 32 : t);

  const data = {
    labels: weatherData.forecast.list.slice(0, 12).map((item) => formatTime(item.dt)),
    datasets: [
      {
        label: 'Temperature',
        data: weatherData.forecast.list.slice(0, 12).map((item) => toTemp(item.main.temp).toFixed(1)),
        borderColor: chartColors.temp,
        backgroundColor: chartColors.tempFill,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        borderWidth: 2.5,
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Card hover>
        <h3 className="section-title mb-6">Temperature Trend</h3>
        <div className="h-[220px]">
          <Line data={data} options={baseChartOptions} />
        </div>
      </Card>
    </motion.div>
  );
};

export default TemperatureChart;
