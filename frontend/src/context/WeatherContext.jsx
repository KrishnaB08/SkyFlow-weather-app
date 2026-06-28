import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  fetchWeatherByCity,
  fetchWeatherByCoords,
  fetchFavorites,
  addToFavorites,
  removeFromFavorites,
  fetchSearchHistory,
  clearSearchHistory
} from '../services/weatherService.js';
import { AuthContext } from './AuthContext.jsx';

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState(() => localStorage.getItem('unit') || 'C');
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
      loadHistory();
    } else {
      setFavorites([]);
      setHistory([]);
    }
  }, [isAuthenticated]);

  const loadFavorites = async () => {
    try {
      const res = await fetchFavorites();
      if (res.success) setFavorites(res.data);
    } catch (err) {
      console.error('Failed to load favorites:', err);
    }
  };

  const loadHistory = async () => {
    try {
      const res = await fetchSearchHistory();
      if (res.success) setHistory(res.data);
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  const searchCity = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchWeatherByCity(city);
      if (res.success) {
        setWeatherData(res.data);
        if (isAuthenticated) {
          loadHistory();
        }
        return { success: true, data: res.data };
      }
      setError(res.message || 'Failed to fetch weather');
      return { success: false };
    } catch (err) {
      const msg = err.response?.data?.message || 'City not found or service error';
      setError(msg);
      setWeatherData(null);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const searchCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchWeatherByCoords(lat, lon);
      if (res.success) {
        setWeatherData(res.data);
        return { success: true, data: res.data };
      }
      setError(res.message || 'Failed to fetch weather');
      return { success: false };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to get weather for coordinates';
      setError(msg);
      setWeatherData(null);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = () => {
    const newUnit = unit === 'C' ? 'F' : 'C';
    setUnit(newUnit);
    localStorage.setItem('unit', newUnit);
  };

  const addFav = async (cityInfo) => {
    if (!isAuthenticated) return { success: false, message: 'Please log in to add favorites' };
    try {
      const res = await addToFavorites(cityInfo);
      if (res.success) {
        setFavorites(prev => [...prev, res.data]);
        return { success: true };
      }
      return { success: false, message: res.message };
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add to favorites';
      return { success: false, message: msg };
    }
  };

  const removeFav = async (id) => {
    if (!isAuthenticated) return { success: false };
    try {
      const res = await removeFromFavorites(id);
      if (res.success) {
        setFavorites(prev => prev.filter(f => f._id !== id));
        return { success: true };
      }
      return { success: false };
    } catch (err) {
      console.error(err);
      return { success: false };
    }
  };

  const wipeHistory = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await clearSearchHistory();
      if (res.success) {
        setHistory([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <WeatherContext.Provider
      value={{
        weatherData,
        loading,
        error,
        unit,
        favorites,
        history,
        searchCity,
        searchCoords,
        toggleUnit,
        addFav,
        removeFav,
        wipeHistory
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};
