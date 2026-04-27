import express from 'express';
import { getCurrentHabits, toggleHabit } from '../controllers/habit.controller';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/current', protect, getCurrentHabits);
router.put('/:habitId/toggle', protect, toggleHabit);

export default router;
