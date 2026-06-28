import SearchHistory from '../models/SearchHistory.js';
import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { memoryHistory } from './weatherController.js';

export const getSearchHistory = asyncHandler(async (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    const history = await SearchHistory.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);
    return successResponse(res, 200, 'Search history retrieved successfully', history);
  } else {
    const history = memoryHistory
      .filter(h => h.user === req.user._id.toString())
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 20);
    return successResponse(res, 200, 'Search history retrieved successfully (Offline Database Mode)', history);
  }
});

export const clearSearchHistory = asyncHandler(async (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    await SearchHistory.deleteMany({ user: req.user._id });
    return successResponse(res, 200, 'Search history cleared successfully');
  } else {
    let i = memoryHistory.length;
    while (i--) {
      if (memoryHistory[i].user === req.user._id.toString()) {
        memoryHistory.splice(i, 1);
      }
    }
    return successResponse(res, 200, 'Search history cleared successfully (Offline Database Mode)');
  }
});
