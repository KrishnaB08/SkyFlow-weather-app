import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackendProxy;

export const getWeatherAlertsByCoords = async (lat, lon, exclude = 'minutely,hourly,daily') =>
  withApiErrorHandling(async () => {
    if (!config.domain.alertsEnabled) {
      return { success: true, data: [] };
    }

    if (useBackend()) {
      const response = await backendApi.get('/weather/alerts', {
        params: { lat, lon },
      });
      return response.data;
    }

    const response = await externalApi.get(config.providers.openWeather.oneCallUrl, {
      params: {
        lat,
        lon,
        exclude,
        appid: config.providers.openWeather.apiKey,
      },
    });

    return {
      success: true,
      data: response.data?.alerts || [],
    };
  });
