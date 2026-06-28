import axios from 'axios';
import { NEWS_API_KEY } from '../config/env.js';

const NEWS_BASE_URL = 'https://newsapi.org/v2';

const isKeyConfigured = () =>
  NEWS_API_KEY && NEWS_API_KEY.trim() !== '';

export const fetchWeatherNews = async ({
  query = 'weather OR climate OR storm',
  language = 'en',
  pageSize = 10,
  page = 1,
  sortBy = 'publishedAt',
} = {}) => {
  if (!isKeyConfigured()) {
    throw new Error('News API key is not configured on the server.');
  }

  const response = await axios.get(`${NEWS_BASE_URL}/everything`, {
    params: {
      q: query,
      language,
      pageSize,
      page,
      sortBy,
      apiKey: NEWS_API_KEY,
    },
    timeout: 10000,
  });

  return {
    articles: response.data?.articles || [],
    totalResults: response.data?.totalResults || 0,
  };
};
