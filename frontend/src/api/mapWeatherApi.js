import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackend;

/**
 * Fetch weather data for multiple cities within a bounding box
 * This is used for displaying temperature/AQI markers on the map
 */
export const fetchWeatherForBoundingBox = async (bounds, zoom) => {
  return withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/bounding-box', {
        params: {
          north: bounds.north,
          south: bounds.south,
          east: bounds.east,
          west: bounds.west,
          zoom
        }
      });
      return response.data;
    }

    // For external API, we'll use a grid-based approach
    // Calculate grid points based on zoom level to limit API calls
    const gridPoints = generateGridPoints(bounds, zoom);
    
    // Fetch weather for each grid point
    const weatherPromises = gridPoints.map(point => 
      fetchWeatherAtPoint(point.lat, point.lon)
    );
    
    const results = await Promise.allSettled(weatherPromises);
    
    const weatherData = results
      .filter(result => result.status === 'fulfilled' && result.value?.success)
      .map(result => result.value.data);
    
    return {
      success: true,
      data: weatherData
    };
  });
};

/**
 * Generate grid points within bounds based on zoom level
 * Higher zoom = more points for better detail
 * Lower zoom = fewer points for performance
 */
const generateGridPoints = (bounds, zoom) => {
  const points = [];
  
  // Adjust grid density based on zoom level
  // Zoom 3-4: Very coarse grid (major regions)
  // Zoom 5-6: Coarse grid (countries)
  // Zoom 7-8: Medium grid (states/provinces)
  // Zoom 9-10: Fine grid (cities)
  // Zoom 11+: Very fine grid (neighborhoods)
  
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
  
  // Generate grid points
  for (let lat = bounds.south; lat <= bounds.north; lat += latStep) {
    for (let lon = bounds.west; lon <= bounds.east; lon += lonStep) {
      points.push({ lat, lon });
    }
  }
  
  // Limit total points to avoid excessive API calls
  const maxPoints = 50;
  if (points.length > maxPoints) {
    // Sample evenly if too many points
    const step = Math.ceil(points.length / maxPoints);
    return points.filter((_, index) => index % step === 0).slice(0, maxPoints);
  }
  
  return points;
};

/**
 * Fetch weather data for a single point
 */
const fetchWeatherAtPoint = async (lat, lon) => {
  try {
    const response = await externalApi.get(
      `${config.providers.openWeather.baseUrl}/weather`,
      {
        params: {
          lat,
          lon,
          units: 'metric',
          appid: config.providers.openWeather.apiKey
        }
      }
    );
    
    return {
      success: true,
      data: {
        lat,
        lon,
        name: response.data.name,
        temp: response.data.main?.temp,
        humidity: response.data.main?.humidity,
        wind: response.data.wind?.speed,
        condition: response.data.weather?.[0]?.description
      }
    };
  } catch (error) {
    return { success: false };
  }
};

/**
 * Fetch AQI data for a single point
 */
export const fetchAQIForPoint = async (lat, lon) => {
  return withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/aqi', {
        params: { lat, lon }
      });
      return response.data;
    }

    const response = await externalApi.get(
      `${config.providers.openWeather.baseUrl}/air_pollution`,
      {
        params: {
          lat,
          lon,
          appid: config.providers.openWeather.apiKey
        }
      }
    );
    
    const aqi = response.data?.list?.[0]?.main?.aqi;
    
    return {
      success: true,
      data: {
        lat,
        lon,
        aqi: aqi || 1
      }
    };
  });
};

/**
 * Batch fetch AQI for multiple points
 */
export const fetchAQIForBoundingBox = async (bounds, zoom) => {
  return withApiErrorHandling(async () => {
    const gridPoints = generateGridPoints(bounds, zoom);
    
    const aqiPromises = gridPoints.map(point => 
      fetchAQIForPoint(point.lat, point.lon)
    );
    
    const results = await Promise.allSettled(aqiPromises);
    
    const aqiData = results
      .filter(result => result.status === 'fulfilled' && result.value?.success)
      .map(result => result.value.data);
    
    return {
      success: true,
      data: aqiData
    };
  });
};
