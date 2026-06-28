import User from '../models/User.js';
import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { memoryUsers } from './authController.js';
import bcrypt from 'bcryptjs';

export const updateUserProfile = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    const user = await User.findById(req.user._id);

    if (user) {
      user.username = username || user.username;
      user.email = email || user.email;
      if (password) {
        user.password = password;
      }

      const updatedUser = await user.save();

      return successResponse(res, 200, 'Profile updated successfully', {
        _id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email
      });
    }
  } else {
    // In-memory update
    const userIndex = memoryUsers.findIndex(u => u._id === req.user._id.toString());
    if (userIndex !== -1) {
      const user = memoryUsers[userIndex];
      user.username = username || user.username;
      user.email = email || user.email;
      if (password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
      }
      return successResponse(res, 200, 'Profile updated successfully (Offline Database Mode)', {
        _id: user._id,
        username: user.username,
        email: user.email
      });
    }
  }

  return errorResponse(res, 404, 'User not found');
});
