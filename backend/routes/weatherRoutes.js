import express from 'express';
import { getWeatherData, getWeatherDataByCoords, getWeatherForBoundingBox, getAQIForBoundingBox } from '../controllers/weatherController.js';
import { optionalProtect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', optionalProtect, getWeatherData);
router.get('/coords', getWeatherDataByCoords);
router.get('/bounding-box', getWeatherForBoundingBox);
router.get('/aqi/bounding-box', getAQIForBoundingBox);

export default router;
