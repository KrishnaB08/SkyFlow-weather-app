import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackendProxy && !config.features.useDirectWeatherApi;

export const getAirQualityByCoords = async (lat, lon) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/air-quality', {
        params: { lat, lon },
      });
      return response.data;
    }

    const response = await externalApi.get(config.providers.openWeather.airPollutionUrl, {
      params: {
        lat,
        lon,
        appid: config.providers.openWeather.apiKey,
      },
    });

    const payload = response.data?.list?.[0] || null;
    return {
      success: true,
      data: payload,
    };
  });
