import axios from 'axios';
import { OPENWEATHER_API_KEY } from '../config/env.js';

const isKeyConfigured = () => {
  return (
    OPENWEATHER_API_KEY &&
    OPENWEATHER_API_KEY !== 'your_openweather_api_key_here' &&
    OPENWEATHER_API_KEY.trim() !== ''
  );
};

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// Deterministic mock coords generator for any city name
const getMockCoords = (cityName) => {
  const name = cityName.trim().toLowerCase();
  const knownCities = {
    london: { lat: 51.5074, lon: -0.1278, country: 'GB' },
    'new york': { lat: 40.7128, lon: -74.006, country: 'US' },
    tokyo: { lat: 35.6762, lon: 139.6503, country: 'JP' },
    paris: { lat: 48.8566, lon: 2.3522, country: 'FR' },
    sydney: { lat: -33.8688, lon: 151.2093, country: 'AU' },
    mumbai: { lat: 19.076, lon: 72.8777, country: 'IN' },
    cairo: { lat: 30.0444, lon: 31.2357, country: 'EG' }
  };

  if (knownCities[name]) return knownCities[name];

  // Hash based generation for consistent query behavior
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const lat = (Math.abs(hash % 120) - 60) + 0.4567;
  const lon = (Math.abs((hash >> 8) % 360) - 180) + 0.1234;
  
  return {
    lat: parseFloat(lat.toFixed(4)),
    lon: parseFloat(lon.toFixed(4)),
    country: name.length % 2 === 0 ? 'US' : 'IN'
  };
};

// Mock weather conditions based on coordinates
const getMockCondition = (lat, lon) => {
  const seed = Math.floor(Math.abs(lat + lon)) % 5;
  const conditions = [
    { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' },
    { id: 803, main: 'Clouds', description: 'broken clouds', icon: '04d' },
    { id: 500, main: 'Rain', description: 'light rain', icon: '10d' },
    { id: 200, main: 'Thunderstorm', description: 'thunderstorm with rain', icon: '11d' },
    { id: 600, main: 'Snow', description: 'light snow', icon: '13d' }
  ];
  return conditions[seed];
};

export const getCoordsForCity = async (cityName) => {
  if (isKeyConfigured()) {
    try {
      const response = await axios.get(
        `${GEO_URL}/direct?q=${encodeURIComponent(cityName)}&limit=1&appid=${OPENWEATHER_API_KEY}`
      );
      if (response.data && response.data.length > 0) {
        return {
          cityName: response.data[0].name,
          lat: response.data[0].lat,
          lon: response.data[0].lon,
          country: response.data[0].country
        };
      }
    } catch (error) {
      console.warn('Geocoding API failed, falling back to mock generator:', error.message);
    }
  }

  const coords = getMockCoords(cityName);
  return {
    cityName: cityName.charAt(0).toUpperCase() + cityName.slice(1),
    lat: coords.lat,
    lon: coords.lon,
    country: coords.country
  };
};

export const getWeatherByCoords = async (lat, lon, cityName = 'Unknown City') => {
  if (isKeyConfigured()) {
    try {
      const currentRes = await axios.get(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`
      );
      const forecastRes = await axios.get(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`
      );
      const aqiRes = await axios.get(
        `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`
      );
      
      let uvIndex = 3;
      try {
        const uvRes = await axios.get(
          `${BASE_URL}/uvi?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`
        );
        if (uvRes.data && typeof uvRes.data.value !== 'undefined') {
          uvIndex = Math.round(uvRes.data.value);
        }
      } catch (uvErr) {
        console.warn('UV Index API failed, falling back to default:', uvErr.message);
      }

      return {
        current: currentRes.data,
        forecast: forecastRes.data,
        airQuality: aqiRes.data,
        uvIndex
      };
    } catch (error) {
      console.warn('Weather APIs failed, falling back to mock weather engine:', error.message);
    }
  }

  // Generate mock details
  const condition = getMockCondition(lat, lon);
  const baseTemp = 25 - Math.abs(lat) * 0.4; // Cooler near poles
  const currentTemp = parseFloat((baseTemp + Math.sin(Date.now() / 3600000) * 2).toFixed(1));
  const humidity = Math.abs(Math.floor(lon * 2) % 40) + 50; // 50-90%
  const windSpeed = parseFloat((Math.abs(lat % 10) + 1).toFixed(1));
  const pressure = 1013 + Math.floor(Math.sin(lat) * 10);
  const uvIndex = Math.max(0, Math.floor(10 - Math.abs(lat) / 10));

  const current = {
    coord: { lat, lon },
    weather: [condition],
    main: {
      temp: currentTemp,
      feels_like: parseFloat((currentTemp + (humidity - 50) * 0.05).toFixed(1)),
      temp_min: currentTemp - 3,
      temp_max: currentTemp + 3,
      pressure,
      humidity
    },
    visibility: 10000,
    wind: { speed: windSpeed, deg: Math.floor(Math.abs(lon * 5) % 360) },
    clouds: { all: condition.main === 'Clouds' ? 75 : condition.main === 'Clear' ? 10 : 90 },
    dt: Math.floor(Date.now() / 1000),
    sys: {
      country: lat > 0 ? 'US' : 'AU',
      sunrise: Math.floor(Date.now() / 1000) - 20000,
      sunset: Math.floor(Date.now() / 1000) + 20000
    },
    name: cityName,
    cod: 200
  };

  // Generate 5-day forecast (3-hour steps = 40 items)
  const list = [];
  const startDt = Math.floor(Date.now() / 1000);
  for (let i = 0; i < 40; i++) {
    const forecastDt = startDt + i * 3 * 3600;
    const hour = new Date(forecastDt * 1000).getHours();
    
    // Smooth diurnal temperature cycle
    const offset = Math.sin((hour - 6) / 24 * 2 * Math.PI) * 4;
    const itemTemp = parseFloat((baseTemp + offset + (i % 3) * 0.5).toFixed(1));
    const itemCondition = getMockCondition(lat + i * 0.1, lon + i * 0.1);

    list.push({
      dt: forecastDt,
      main: {
        temp: itemTemp,
        feels_like: itemTemp,
        temp_min: itemTemp - 1,
        temp_max: itemTemp + 1,
        pressure: pressure + (i % 2),
        humidity: Math.min(100, Math.max(10, humidity + (i % 5) - 2))
      },
      weather: [itemCondition],
      clouds: { all: itemCondition.main === 'Clouds' ? 80 : 20 },
      wind: { speed: windSpeed + (i % 3) * 0.4, deg: 180 },
      visibility: 10000,
      dt_txt: new Date(forecastDt * 1000).toISOString().replace('T', ' ').slice(0, 19)
    });
  }

  const forecast = {
    list,
    city: {
      name: cityName,
      coord: { lat, lon },
      country: lat > 0 ? 'US' : 'AU',
      timezone: 3600
    }
  };

  const airQuality = {
    coord: [lat, lon],
    list: [
      {
        main: { aqi: Math.abs(Math.floor(lat) % 5) + 1 }, // 1 to 5
        components: {
          co: 200 + Math.abs(lon * 2) % 100,
          no: 0.1,
          no2: 2.5,
          o3: 45 + (lat % 20),
          so2: 1.2,
          pm2_5: 5 + (lat % 15),
          pm10: 10 + (lon % 20),
          nh3: 0.5
        },
        dt: Math.floor(Date.now() / 1000)
      }
    ]
  };

  return { current, forecast, airQuality, uvIndex };
};
