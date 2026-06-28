import { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext.jsx';

export const useWeather = () => {
  return useContext(WeatherContext);
};
