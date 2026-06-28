import { getCoordsForCity, getWeatherByCoords } from '../services/openWeatherService.js';
import SearchHistory from '../models/SearchHistory.js';
import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import axios from 'axios';
import { OPENWEATHER_API_KEY } from '../config/env.js';

// Memory fallback for history
export const memoryHistory = [];

export const getWeatherData = asyncHandler(async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return errorResponse(res, 400, 'City parameter is required');
  }

  // 1. Get coordinates
  const coords = await getCoordsForCity(city);
  
  // 2. Get weather by coordinates
  const weatherData = await getWeatherByCoords(coords.lat, coords.lon, coords.cityName);

  // 3. Log search if user is logged in
  if (req.user) {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (isDbConnected) {
      try {
        await SearchHistory.create({
          user: req.user._id,
          query: coords.cityName
        });
      } catch (err) {
        console.error('Failed to save search history:', err.message);
      }
    } else {
      memoryHistory.push({
        _id: new mongoose.Types.ObjectId().toString(),
        user: req.user._id.toString(),
        query: coords.cityName,
        createdAt: new Date()
      });
    }
  }

  return successResponse(res, 200, 'Weather data retrieved successfully', {
    cityName: coords.cityName,
    country: coords.country,
    lat: coords.lat,
    lon: coords.lon,
    ...weatherData
  });
});

export const getWeatherDataByCoords = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return errorResponse(res, 400, 'Latitude and longitude parameters are required');
  }

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lon);

  if (isNaN(latitude) || isNaN(longitude)) {
    return errorResponse(res, 400, 'Invalid latitude or longitude');
  }

  const weatherData = await getWeatherByCoords(latitude, longitude, `Location (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`);

  return successResponse(res, 200, 'Weather data retrieved successfully', {
    cityName: weatherData.current.name || `Coords (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`,
    country: weatherData.current.sys.country || '',
    lat: latitude,
    lon: longitude,
    ...weatherData
  });
});

/**
 * Fetch weather data for multiple points within a bounding box
 * Used for map layer visualization (temperature/AQI markers)
 */
export const getWeatherForBoundingBox = asyncHandler(async (req, res) => {
  const { north, south, east, west, zoom } = req.query;

  if (!north || !south || !east || !west) {
    return errorResponse(res, 400, 'Bounding box parameters (north, south, east, west) are required');
  }

  const n = parseFloat(north);
  const s = parseFloat(south);
  const e = parseFloat(east);
  const w = parseFloat(west);
  const zoomLevel = parseInt(zoom) || 5;

  if (isNaN(n) || isNaN(s) || isNaN(e) || isNaN(w)) {
    return errorResponse(res, 400, 'Invalid bounding box coordinates');
  }

  // Generate grid points based on zoom level
  const gridPoints = generateGridPoints({ north: n, south: s, east: e, west: w }, zoomLevel);

  // Fetch weather for each point
  const weatherPromises = gridPoints.map(point => 
    fetchWeatherAtPoint(point.lat, point.lon)
  );

  const results = await Promise.allSettled(weatherPromises);

  const weatherData = results
    .filter(result => result.status === 'fulfilled' && result.value !== null)
    .map(result => result.value);

  return successResponse(res, 200, 'Bounding box weather data retrieved successfully', weatherData);
});

/**
 * Fetch AQI data for multiple points within a bounding box
 */
export const getAQIForBoundingBox = asyncHandler(async (req, res) => {
  const { north, south, east, west, zoom } = req.query;

  if (!north || !south || !east || !west) {
    return errorResponse(res, 400, 'Bounding box parameters (north, south, east, west) are required');
  }

  const n = parseFloat(north);
  const s = parseFloat(south);
  const e = parseFloat(east);
  const w = parseFloat(west);
  const zoomLevel = parseInt(zoom) || 5;

  if (isNaN(n) || isNaN(s) || isNaN(e) || isNaN(w)) {
    return errorResponse(res, 400, 'Invalid bounding box coordinates');
  }

  // Generate grid points based on zoom level
  const gridPoints = generateGridPoints({ north: n, south: s, east: e, west: w }, zoomLevel);

  // Fetch AQI for each point
  const aqiPromises = gridPoints.map(point => 
    fetchAQIAtPoint(point.lat, point.lon)
  );

  const results = await Promise.allSettled(aqiPromises);

  const aqiData = results
    .filter(result => result.status === 'fulfilled' && result.value !== null)
    .map(result => result.value);

  return successResponse(res, 200, 'Bounding box AQI data retrieved successfully', aqiData);
});

/**
 * Generate grid points within bounds based on zoom level
 */
const generateGridPoints = (bounds, zoom) => {
  const points = [];
  
  let latStep, lonStep;
  
  if (zoom <= 4) {
    latStep = 20;
    lonStep = 20;
  } else if (zoom <= 6) {
    latStep = 10;
    lonStep = 10;
  } else if (zoom <= 8) {
    latStep = 5;
    lonStep = 5;
  } else if (zoom <= 10) {
    latStep = 2;
    lonStep = 2;
  } else {
    latStep = 1;
    lonStep = 1;
  }
  
  for (let lat = bounds.south; lat <= bounds.north; lat += latStep) {
    for (let lon = bounds.west; lon <= bounds.east; lon += lonStep) {
      points.push({ lat, lon });
    }
  }
  
  // Limit total points
  const maxPoints = 50;
  if (points.length > maxPoints) {
    const step = Math.ceil(points.length / maxPoints);
    return points.filter((_, index) => index % step === 0).slice(0, maxPoints);
  }
  
  return points;
};

/**
 * Fetch weather for a single point
 */
const fetchWeatherAtPoint = async (lat, lon) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          lat,
          lon,
          units: 'metric',
          appid: OPENWEATHER_API_KEY
        }
      }
    );
    
    return {
      lat,
      lon,
      name: response.data.name,
      temp: response.data.main?.temp,
      humidity: response.data.main?.humidity,
      wind: response.data.wind?.speed,
      condition: response.data.weather?.[0]?.description
    };
  } catch (error) {
    return null;
  }
};

/**
 * Fetch AQI for a single point
 */
const fetchAQIAtPoint = async (lat, lon) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/air_pollution`,
      {
        params: {
          lat,
          lon,
          appid: OPENWEATHER_API_KEY
        }
      }
    );
    
    const aqi = response.data?.list?.[0]?.main?.aqi;
    
    return {
      lat,
      lon,
      aqi: aqi || 1
    };
  } catch (error) {
    return null;
  }
};
