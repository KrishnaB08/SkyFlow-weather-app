import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackendProxy;

export const geocodeCity = async (query, limit = 5) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/geocoding/forward', {
        params: { query, limit },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.maps.nominatimBaseUrl}/search`, {
      params: {
        q: query,
        format: 'jsonv2',
        addressdetails: 1,
        limit,
      },
      headers: {
        'Accept-Language': config.app.defaultLang,
      },
    });

    return {
      success: true,
      data: response.data || [],
    };
  });

export const reverseGeocode = async (lat, lon) =>
  withApiErrorHandling(async () => {
    if (useBackend()) {
      const response = await backendApi.get('/geocoding/reverse', {
        params: { lat, lon },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.maps.nominatimBaseUrl}/reverse`, {
      params: {
        lat,
        lon,
        format: 'jsonv2',
        addressdetails: 1,
      },
      headers: {
        'Accept-Language': config.app.defaultLang,
      },
    });

    return {
      success: true,
      data: response.data || null,
    };
  });
