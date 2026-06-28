import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import { chartColors, getChartOptions, chartFont } from '../../constants/chartDefaults.js';
import Card from '../ui/Card.jsx';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const UnifiedWeatherChart = () => {
  const { weatherData, unit } = useContext(WeatherContext);
  const [activeTab, setActiveTab] = useState('temp');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setIsDark(document.documentElement.classList.contains('dark'));
    return () => observer.disconnect();
  }, []);

  if (!weatherData) return null;

  const toTemp = (t) => (unit === 'F' ? (t * 9) / 5 + 32 : t);

  const tabs = [
    { id: 'temp', label: 'Temperature' },
    { id: 'humidity', label: 'Humidity' },
    { id: 'wind', label: 'Wind Speed' },
    { id: 'aqi', label: 'AQI' },
    { id: 'rain', label: 'Rain Prob' },
    { id: 'pressure', label: 'Pressure' },
  ];

  const getChartData = () => {
    const forecast = weatherData.forecast.list.slice(0, 12);
    const labels = forecast.map((item) => formatTime(item.dt));
    let data = [];
    let color = '';
    let fill = '';
    let label = '';

    switch (activeTab) {
      case 'temp':
        data = forecast.map((item) => toTemp(item.main.temp).toFixed(1));
        color = chartColors.temp;
        fill = chartColors.tempFill;
        label = `Temperature (°${unit})`;
        break;
      case 'humidity':
        data = forecast.map((item) => item.main.humidity);
        color = chartColors.humidity;
        fill = chartColors.humidityFill;
        label = 'Humidity (%)';
        break;
      case 'wind':
        data = forecast.map((item) => item.wind.speed.toFixed(1));
        color = chartColors.wind;
        fill = chartColors.windFill;
        label = 'Wind Speed (m/s)';
        break;
      case 'aqi':
        // AQI data might not have a full hourly forecast array matching `list`. 
        // We'll use the available air quality data or mock variations for display.
        const aqiData = weatherData.airQuality.list;
        data = forecast.map((_, i) => aqiData[i] ? aqiData[i].main.aqi : aqiData[0].main.aqi);
        color = chartColors.aqi;
        fill = chartColors.aqiFill;
        label = 'AQI Index';
        break;
      case 'rain':
        data = forecast.map((item) => (item.pop * 100).toFixed(0)); // Probability of Precipitation (pop)
        color = chartColors.rain;
        fill = chartColors.rainFill;
        label = 'Rain Prob (%)';
        break;
      case 'pressure':
        data = forecast.map((item) => item.main.pressure);
        color = chartColors.pressure;
        fill = chartColors.pressureFill;
        label = 'Pressure (hPa)';
        break;
      default:
        break;
    }

    return {
      labels,
      datasets: [
        {
          label,
          data,
          borderColor: color,
          backgroundColor: (context) => {
            const ctx = context.chart.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 200);
            gradient.addColorStop(0, fill);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            return gradient;
          },
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 5,
          borderWidth: 2.5,
        },
      ],
    };
  };

  const options = getChartOptions(isDark);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Card hover>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-glass-border pb-4">
          <h3 className="section-title m-0">Weather Trends</h3>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-cloud-200 dark:bg-slate-700 text-text-primary shadow-sm'
                    : 'text-text-muted hover:bg-cloud-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-[260px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              <Line data={getChartData()} options={options} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
};

export default UnifiedWeatherChart;
