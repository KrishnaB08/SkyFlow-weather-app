import React, { useContext } from 'react';
import { Wind } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { motion } from 'framer-motion';

const PollutantBar = ({ label, value, max, unit }) => {
  const percentage = Math.min((value / max) * 100, 100);
  let color = 'bg-emerald-500';
  if (percentage > 25) color = 'bg-amber-500';
  if (percentage > 50) color = 'bg-orange-500';
  if (percentage > 75) color = 'bg-red-500';
  if (percentage >= 95) color = 'bg-purple-500';

  return (
    <div className="flex flex-col gap-1.5 p-2.5 bg-white/40 dark:bg-slate-900/40 rounded-xl border border-white/20 dark:border-slate-800/30">
      <div className="flex justify-between items-center text-[10px] font-bold text-text-muted uppercase">
        <span>{label}</span>
        <span className="text-text-primary">{value.toFixed(1)} {unit}</span>
      </div>
      <div className="relative w-full h-1.5 bg-cloud-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`absolute h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
};

export const AirQualityCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData || !weatherData.airQuality) return null;

  const aqiData = weatherData.airQuality.list[0];
  const aqi = aqiData.main.aqi; // 1 to 5
  const comps = aqiData.components;

  const aqiDetails = {
    1: { label: 'Good', color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25', desc: 'Air quality is satisfactory; air pollution poses little or no risk.', health: 'Ideal air quality for outdoor activities.' },
    2: { label: 'Fair', color: 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/25', desc: 'Air quality is acceptable; however, sensitive groups may experience minor effects.', health: 'Unusually sensitive people should consider reducing prolonged outdoor exertion.' },
    3: { label: 'Moderate', color: 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/25', desc: 'Sensitive groups may experience health effects; general public is not likely affected.', health: 'Children, older adults, and those with respiratory issues should limit outdoor exertion.' },
    4: { label: 'Poor', color: 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/25', desc: 'Everyone may begin to experience health effects; sensitive groups may feel serious effects.', health: 'Active children and adults, and people with respiratory disease, should avoid prolonged outdoor exertion.' },
    5: { label: 'Very Poor', color: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25', desc: 'Health alert: everyone may experience more serious health effects.', health: 'Everyone should avoid all physical activities outdoors.' },
    6: { label: 'Hazardous', color: 'text-rose-800 dark:text-rose-400 bg-rose-900/10 border-rose-900/25', desc: 'Health warning of emergency conditions.', health: 'Everyone should remain indoors and keep activity levels low.' }
  };

  const activeDetail = aqiDetails[aqi] || aqiDetails[1];

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-glass-border pb-3">
        <Wind className="w-5 h-5 text-text-muted" />
        <h3 className="section-title">Air Quality Index</h3>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-text-primary">{aqi}</span>
            <span className="text-[10px] text-text-label font-bold uppercase tracking-wider">AQI Index</span>
          </div>
          <span className={`px-4 py-1.5 rounded-full border text-xs font-bold ${activeDetail.color}`}>
            {activeDetail.label}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="text-sm text-text-secondary font-semibold leading-relaxed">
            {activeDetail.desc}
          </p>
          <p className="text-xs text-text-muted italic leading-relaxed">
            Recommendation: {activeDetail.health}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          <PollutantBar label="PM2.5" value={comps.pm2_5} max={75} unit="µg/m³" />
          <PollutantBar label="PM10" value={comps.pm10} max={150} unit="µg/m³" />
          <PollutantBar label="CO" value={comps.co} max={10000} unit="µg/m³" />
          <PollutantBar label="NO₂" value={comps.no2} max={200} unit="µg/m³" />
          <PollutantBar label="SO₂" value={comps.so2} max={100} unit="µg/m³" />
          <PollutantBar label="O₃" value={comps.o3} max={200} unit="µg/m³" />
        </div>
      </div>
    </div>
  );
};

export default AirQualityCard;
