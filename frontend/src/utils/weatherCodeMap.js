import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudDrizzle,
  CloudFog,
  Wind
} from 'lucide-react';

export const getWeatherCondition = (id, iconCode) => {
  const isNight = iconCode ? iconCode.endsWith('n') : false;

  // Thunderstorm
  if (id >= 200 && id < 300) {
    return {
      name: 'Thunderstorm',
      icon: CloudLightning,
      bgGradient: 'from-slate-800 to-indigo-950 dark:from-slate-900 dark:to-indigo-950',
      animName: 'thunderstorm',
      colorClass: 'text-indigo-400'
    };
  }

  // Drizzle
  if (id >= 300 && id < 400) {
    return {
      name: 'Drizzle',
      icon: CloudDrizzle,
      bgGradient: 'from-slate-600 to-sky-900 dark:from-slate-800 dark:to-sky-950',
      animName: 'rainy',
      colorClass: 'text-sky-300'
    };
  }

  // Rain
  if (id >= 500 && id < 600) {
    return {
      name: 'Rain',
      icon: CloudRain,
      bgGradient: 'from-slate-700 to-slate-900 dark:from-slate-850 dark:to-slate-950',
      animName: 'rainy',
      colorClass: 'text-blue-450'
    };
  }

  // Snow
  if (id >= 600 && id < 700) {
    return {
      name: 'Snow',
      icon: Snowflake,
      bgGradient: 'from-sky-700 to-blue-900 dark:from-sky-900 dark:to-blue-950',
      animName: 'snowy',
      colorClass: 'text-blue-200'
    };
  }

  // Atmosphere (Mist, Fog, etc.)
  if (id >= 700 && id < 800) {
    return {
      name: 'Foggy',
      icon: CloudFog,
      bgGradient: 'from-zinc-650 to-slate-800 dark:from-zinc-800 dark:to-slate-900',
      animName: 'cloudy',
      colorClass: 'text-zinc-300'
    };
  }

  // Clear Sky
  if (id === 800) {
    return {
      name: isNight ? 'Clear Night' : 'Clear Sky',
      icon: isNight ? Moon : Sun,
      bgGradient: isNight ? 'from-slate-950 to-indigo-950 dark:from-slate-950 dark:to-indigo-950' : 'from-sky-400 to-blue-600 dark:from-sky-900 dark:to-indigo-950',
      animName: isNight ? 'clear-night' : 'sunny',
      colorClass: isNight ? 'text-indigo-200' : 'text-amber-400'
    };
  }

  // Clouds
  if (id > 800 && id < 900) {
    return {
      name: 'Cloudy',
      icon: Cloud,
      bgGradient: isNight ? 'from-slate-900 to-indigo-950 dark:from-slate-900 dark:to-slate-950' : 'from-sky-300 to-slate-500 dark:from-slate-850 dark:to-slate-950',
      animName: 'cloudy',
      colorClass: 'text-slate-200'
    };
  }

  return {
    name: 'Unknown',
    icon: Wind,
    bgGradient: 'from-emerald-800 to-brand-950 dark:from-emerald-950 dark:to-brand-950',
    animName: 'sunny',
    colorClass: 'text-brand-600'
  };
};
