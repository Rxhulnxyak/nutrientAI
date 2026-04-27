import express from 'express';
import { getUserStats, getWeeklyAnalytics } from '../controllers/user.controller';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/me/stats', protect, getUserStats);
router.get('/analytics/weekly', protect, getWeeklyAnalytics);

export default router;
