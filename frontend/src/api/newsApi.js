import { backendApi, externalApi, withApiErrorHandling } from './axios.js';
import { config } from '../config/config.js';

const useBackend = () => config.features.useBackendProxy;

export const getWeatherNews = async ({
  query = 'weather OR climate',
  language = 'en',
  pageSize = 10,
  page = 1,
  sortBy = 'publishedAt',
} = {}) =>
  withApiErrorHandling(async () => {
    if (!config.features.enableWeatherNews) {
      return { success: true, data: [] };
    }

    if (useBackend()) {
      const response = await backendApi.get('/news/weather', {
        params: { query, language, pageSize, page, sortBy },
      });
      return response.data;
    }

    const response = await externalApi.get(`${config.providers.newsApi.baseUrl}/everything`, {
      params: {
        q: query,
        language,
        pageSize,
        page,
        sortBy,
        apiKey: config.providers.newsApi.apiKey,
      },
    });

    return {
      success: true,
      data: response.data?.articles || [],
      totalResults: response.data?.totalResults || 0,
    };
  });
