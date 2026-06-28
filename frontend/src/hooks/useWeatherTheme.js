import { useContext, useEffect } from 'react';
import { WeatherContext } from '../context/WeatherContext.jsx';
import { getWeatherTheme } from '../utils/getWeatherTheme.js';
import { SKY_THEMES } from '../constants/weatherThemes.js';

/**
 * Syncs the document sky theme with current weather data.
 * Drives CSS variables and LiveSkyBackground scene selection.
 */
export const useWeatherTheme = () => {
  const { weatherData } = useContext(WeatherContext);
  const skyTheme = weatherData ? getWeatherTheme(weatherData) : SKY_THEMES.DEFAULT;

  useEffect(() => {
    document.documentElement.setAttribute('data-sky-theme', skyTheme);
    return () => document.documentElement.setAttribute('data-sky-theme', SKY_THEMES.DEFAULT);
  }, [skyTheme]);

  return { skyTheme };
};
