import asyncHandler from '../utils/asyncHandler.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { fetchWeatherNews } from '../services/newsService.js';

export const getWeatherNews = asyncHandler(async (req, res) => {
  const {
    query = 'weather OR climate OR storm',
    language = 'en',
    pageSize = '10',
    page = '1',
    sortBy = 'publishedAt',
  } = req.query;

  const result = await fetchWeatherNews({
    query,
    language,
    pageSize: Math.min(parseInt(pageSize, 10) || 10, 20),
    page: parseInt(page, 10) || 1,
    sortBy,
  });

  return successResponse(res, 200, 'News articles retrieved successfully', {
    articles: result.articles,
    totalResults: result.totalResults,
  });
});
