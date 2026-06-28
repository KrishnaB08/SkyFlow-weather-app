import express from 'express';
import { getWeatherNews } from '../controllers/newsController.js';

const router = express.Router();

// GET /api/news/weather
router.get('/weather', getWeatherNews);

export default router;
