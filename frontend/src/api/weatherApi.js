import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackendProxy && !config.features.useDirectWeatherApi;

const mapOpenWeatherPayload = (current, forecast) => {
  if (!current) return null;
  return {
    cityName: current?.name,
    country: current?.sys?.country,
    lat: current?.coord?.lat,
    lon: current?.coord?.lon,
    current,
    forecast,
    uvIndex: null,
    airQuality: null,
  };
};

export const getCurrentWeatherByCity = async (city, units = 'metric', lang = config.app.defaultLang) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather', {
        params: { city, units, lang },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.openWeather.baseUrl}/weather`, {
      params: {
        q: city,
        appid: config.providers.openWeather.apiKey,
        units,
        lang,
      },
    });
    return response.data;
  });

export const getForecastByCity = async (city, units = 'metric', lang = config.app.defaultLang) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/forecast', {
        params: { city, units, lang },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.openWeather.baseUrl}/forecast`, {
      params: {
        q: city,
        appid: config.providers.openWeather.apiKey,
        units,
        lang,
      },
    });
    return response.data;
  });

export const getCurrentWeatherByCoords = async (lat, lon, units = 'metric', lang = config.app.defaultLang) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/coords', {
        params: { lat, lon, units, lang },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.openWeather.baseUrl}/weather`, {
      params: {
        lat,
        lon,
        appid: config.providers.openWeather.apiKey,
        units,
        lang,
      },
    });
    return response.data;
  });

export const getForecastByCoords = async (lat, lon, units = 'metric', lang = config.app.defaultLang) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/forecast/coords', {
        params: { lat, lon, units, lang },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.openWeather.baseUrl}/forecast`, {
      params: {
        lat,
        lon,
        appid: config.providers.openWeather.apiKey,
        units,
        lang,
      },
    });
    return response.data;
  });

export const getWeatherBundleByCity = async (city, units = 'metric', lang = config.app.defaultLang) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather', {
        params: { city, units, lang },
      });
      return response.data;
    }

    const [current, forecast] = await Promise.all([
      getCurrentWeatherByCity(city, units, lang),
      getForecastByCity(city, units, lang),
    ]);

    return {
      success: true,
      data: mapOpenWeatherPayload(current, forecast),
    };
  });
