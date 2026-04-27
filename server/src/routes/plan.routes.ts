import express from 'express';
import { getCurrentPlan, generateAIPlan, deletePlan } from '../controllers/plan.controller';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/current', protect, getCurrentPlan);
router.post('/generate', protect, generateAIPlan);
router.delete('/:id', protect, deletePlan);

export default router;
