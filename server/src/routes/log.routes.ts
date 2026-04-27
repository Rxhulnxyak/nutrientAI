import express from 'express';
import { getLogByDate, addMealEntry, deleteMealEntry, updateWater } from '../controllers/log.controller';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/:date', protect, getLogByDate);
router.post('/:date/meals/:mealType', protect, addMealEntry);
router.delete('/:date/meals/:mealType/:entryId', protect, deleteMealEntry);
router.put('/:date/water', protect, updateWater);

export default router;
