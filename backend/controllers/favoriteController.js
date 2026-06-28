import FavoriteCity from '../models/FavoriteCity.js';
import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export const memoryFavorites = [];

export const getFavorites = asyncHandler(async (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    const favorites = await FavoriteCity.find({ user: req.user._id });
    return successResponse(res, 200, 'Favorites retrieved successfully', favorites);
  } else {
    const favorites = memoryFavorites.filter(f => f.user === req.user._id.toString());
    return successResponse(res, 200, 'Favorites retrieved successfully (Offline Database Mode)', favorites);
  }
});

export const addFavorite = asyncHandler(async (req, res) => {
  const { cityName, lat, lon, country } = req.body;

  if (!cityName) {
    return errorResponse(res, 400, 'City name is required');
  }

  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    try {
      const favorite = await FavoriteCity.create({
        user: req.user._id,
        cityName,
        lat,
        lon,
        country
      });
      return successResponse(res, 201, 'City added to favorites', favorite);
    } catch (error) {
      if (error.code === 11000) {
        return errorResponse(res, 400, 'City is already in your favorites');
      }
      throw error;
    }
  } else {
    const alreadyFav = memoryFavorites.find(
      f => f.user === req.user._id.toString() && f.cityName.toLowerCase() === cityName.toLowerCase()
    );
    if (alreadyFav) {
      return errorResponse(res, 400, 'City is already in your favorites (Offline Database Mode)');
    }

    const newFav = {
      _id: new mongoose.Types.ObjectId().toString(),
      user: req.user._id.toString(),
      cityName,
      lat: lat || 0,
      lon: lon || 0,
      country: country || '',
      createdAt: new Date()
    };
    memoryFavorites.push(newFav);
    return successResponse(res, 201, 'City added to favorites (Offline Database Mode)', newFav);
  }
});

export const deleteFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    const favorite = await FavoriteCity.findOneAndDelete({ _id: id, user: req.user._id });
    if (!favorite) {
      return errorResponse(res, 404, 'Favorite city not found or unauthorized');
    }
    return successResponse(res, 200, 'City removed from favorites', favorite);
  } else {
    const index = memoryFavorites.findIndex(f => f._id === id && f.user === req.user._id.toString());
    if (index === -1) {
      return errorResponse(res, 404, 'Favorite city not found (Offline Database Mode)');
    }
    const deleted = memoryFavorites.splice(index, 1)[0];
    return successResponse(res, 200, 'City removed from favorites (Offline Database Mode)', deleted);
  }
});
