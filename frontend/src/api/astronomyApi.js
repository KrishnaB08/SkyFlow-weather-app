import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackendProxy;

export const getAstronomyByCoords = async (lat, lon) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/weather/astronomy', {
        params: { lat, lon },
      });
      return response.data;
    }

    const response = await externalApi.get(config.providers.openWeather.oneCallUrl, {
      params: {
        lat,
        lon,
        exclude: 'minutely,hourly,daily,alerts',
        appid: config.providers.openWeather.apiKey,
      },
    });

    const current = response.data?.current || {};
    return {
      success: true,
      data: {
        sunrise: current.sunrise || null,
        sunset: current.sunset || null,
        moonrise: current.moonrise || null,
        moonset: current.moonset || null,
        moonPhase: current.moon_phase || null,
      },
    };
  });
