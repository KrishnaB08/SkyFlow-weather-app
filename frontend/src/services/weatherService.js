import axiosInstance from './axiosInstance.js';
import {
  getWeatherBundleByCity,
  getCurrentWeatherByCoords,
  getForecastByCoords,
} from '../api/index.js';

export const fetchWeatherByCity = async (city) => {
  return getWeatherBundleByCity(city);
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await axiosInstance.get('/weather/coords', {
      params: { lat, lon },
    });
    return response.data;
  } catch (err) {
    // Fallback: call OWM directly if backend fails
    const [current, forecast] = await Promise.all([
      getCurrentWeatherByCoords(lat, lon),
      getForecastByCoords(lat, lon),
    ]);
    return {
      success: true,
      data: {
        cityName: current?.name,
        country: current?.sys?.country,
        lat: current?.coord?.lat ?? lat,
        lon: current?.coord?.lon ?? lon,
        current,
        forecast,
        uvIndex: null,
        airQuality: null,
      },
    };
  }
};

export const fetchFavorites = async () => {
  const response = await axiosInstance.get('/favorites');
  return response.data;
};

export const addToFavorites = async (favoriteData) => {
  const response = await axiosInstance.post('/favorites', favoriteData);
  return response.data;
};

export const removeFromFavorites = async (id) => {
  const response = await axiosInstance.delete(`/favorites/${id}`);
  return response.data;
};

export const fetchSearchHistory = async () => {
  const response = await axiosInstance.get('/history');
  return response.data;
};

export const clearSearchHistory = async () => {
  const response = await axiosInstance.delete('/history');
  return response.data;
};
