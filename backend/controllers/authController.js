import mongoose from 'mongoose';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import asyncHandler from '../utils/asyncHandler.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import bcrypt from 'bcryptjs';

// Memory DB for offline fallbacks
const memoryUsers = [];

export const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return errorResponse(res, 400, 'User already exists');
    }
    const user = await User.create({ username, email, password });
    if (user) {
      return successResponse(res, 201, 'User registered successfully', {
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id)
      });
    }
  } else {
    // In-memory fallback
    const userExists = memoryUsers.find(u => u.email === email || u.username === username);
    if (userExists) {
      return errorResponse(res, 400, 'User already exists (Offline Database Mode)');
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const mockId = new mongoose.Types.ObjectId().toString();
    const newUser = { _id: mockId, username, email, password: hashedPassword };
    memoryUsers.push(newUser);
    
    return successResponse(res, 201, 'User registered successfully (Offline Database Mode)', {
      _id: mockId,
      username,
      email,
      token: generateToken(mockId)
    });
  }
  return errorResponse(res, 400, 'Invalid user data');
});

export const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const isDbConnected = mongoose.connection.readyState === 1;

  if (isDbConnected) {
    const user = await User.findOne({ email }).select('+password');
    if (user && (await user.matchPassword(password))) {
      return successResponse(res, 200, 'Login successful', {
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id)
      });
    }
  } else {
    // In-memory fallback
    const user = memoryUsers.find(u => u.email === email);
    if (user && (await bcrypt.compare(password, user.password))) {
      return successResponse(res, 200, 'Login successful (Offline Database Mode)', {
        _id: user._id,
        username: user.username,
        email: user.email,
        token: generateToken(user._id)
      });
    }
  }

  return errorResponse(res, 401, 'Invalid email or password');
});

export const getUserProfile = asyncHandler(async (req, res) => {
  // req.user is set in protect middleware
  if (req.user) {
    return successResponse(res, 200, 'User profile retrieved', {
      _id: req.user._id,
      username: req.user.username,
      email: req.user.email
    });
  }
  return errorResponse(res, 404, 'User not found');
});
export { memoryUsers };
