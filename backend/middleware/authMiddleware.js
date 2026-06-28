import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { JWT_SECRET } from '../config/env.js';
import asyncHandler from '../utils/asyncHandler.js';
import { errorResponse } from '../utils/apiResponse.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      
      const isDbConnected = mongoose.connection.readyState === 1;
      
      if (isDbConnected) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        req.user = {
          _id: decoded.id,
          username: 'offline_user',
          email: 'offline_user@example.com',
          isMock: true
        };
      }

      if (!req.user) {
        return errorResponse(res, 401, 'Not authorized, user not found');
      }

      next();
    } catch (error) {
      console.error(error);
      return errorResponse(res, 401, 'Not authorized, token failed');
    }
  }

  if (!token) {
    return errorResponse(res, 401, 'Not authorized, no token provided');
  }
});

export const optionalProtect = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      const isDbConnected = mongoose.connection.readyState === 1;

      if (isDbConnected) {
        req.user = await User.findById(decoded.id).select('-password');
      } else {
        req.user = {
          _id: decoded.id,
          username: 'offline_user',
          email: 'offline_user@example.com',
          isMock: true
        };
      }
    } catch (error) {
      console.warn('Optional JWT verification failed:', error.message);
    }
  }
  next();
};
