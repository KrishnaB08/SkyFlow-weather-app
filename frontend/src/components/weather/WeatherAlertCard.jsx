import React, { useContext } from 'react';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { WeatherContext } from '../../context/WeatherContext.jsx';
import { getWeatherCondition } from '../../utils/weatherCodeMap.js';

export const WeatherAlertCard = () => {
  const { weatherData } = useContext(WeatherContext);

  if (!weatherData) return null;

  const { current } = weatherData;
  const weather = current.weather[0];
  const condition = getWeatherCondition(weather.id, weather.icon);

  const getAdvisory = (animName, temp) => {
    switch (animName) {
      case 'thunderstorm':
        return {
          title: 'Thunderstorm Warning',
          desc: 'Severe thunderstorm in area. Seek shelter indoors immediately. Keep electronic gear protected.',
          type: 'warning',
          color: 'bg-red-500/10 border-red-500/25 text-red-550'
        };
      case 'rainy':
        return {
          title: 'Rain Advisory',
          desc: 'Wet roadways. Reduce driving speed. Remember your umbrella before heading outside.',
          type: 'info',
          color: 'bg-blue-500/10 border-blue-500/25 text-blue-500'
        };
      case 'snowy':
        return {
          title: 'Snow & Ice Advisory',
          desc: 'Slippery walkways and icy roads. Dress in warm layers and keep pets indoors.',
          type: 'warning',
          color: 'bg-sky-500/10 border-sky-500/25 text-sky-500'
        };
      default:
        if (temp >= 35) {
          return {
            title: 'Extreme Heat Warning',
            desc: 'Temperatures are very high. Stay hydrated, wear light clothing, and avoid midday sun.',
            type: 'warning',
            color: 'bg-orange-550/10 border-orange-500/25 text-orange-550'
          };
        }
        if (temp <= 5) {
          return {
            title: 'Cold Weather Advisory',
            desc: 'Cold temperatures detected. Bundle up in layers and keep warm.',
            type: 'info',
            color: 'bg-blue-500/10 border-blue-500/25 text-blue-450'
          };
        }
        return {
          title: 'No Active Alerts',
          desc: 'Weather conditions are normal. Enjoy your day! No active hazards or warnings at this time.',
          type: 'success',
          color: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-450'
        };
    }
  };

  const alert = getAdvisory(condition.animName, current.main.temp);

  const icons = {
    warning: <AlertCircle className="w-5 h-5 flex-shrink-0" />,
    info: <Info className="w-5 h-5 flex-shrink-0" />,
    success: <CheckCircle className="w-5 h-5 flex-shrink-0" />
  };

  return (
    <div className={`glass-card p-6 border ${alert.color} bg-opacity-10 dark:bg-opacity-5 flex flex-col gap-2.5`}>
      <div className="flex items-center gap-2">
        {icons[alert.type]}
        <h4 className="font-extrabold text-xs tracking-wider uppercase">{alert.title}</h4>
      </div>
      <p className="text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-300">
        {alert.desc}
      </p>
    </div>
  );
};

export default WeatherAlertCard;
