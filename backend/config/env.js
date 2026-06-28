import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 5000;
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/weather_app_db';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey1234567890';
export const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';
export const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY || '';
export const NEWS_API_KEY = process.env.NEWS_API_KEY || '';
export const NODE_ENV = process.env.NODE_ENV || 'development';
