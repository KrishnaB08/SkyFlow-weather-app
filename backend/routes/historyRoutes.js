import express from 'express';
import { getSearchHistory, clearSearchHistory } from '../controllers/historyController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getSearchHistory);
router.delete('/', protect, clearSearchHistory);

export default router;
