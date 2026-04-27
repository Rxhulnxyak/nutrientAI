import express from 'express';
import { analyzeMeal, getSuggestions, chat } from '../controllers/ai.controller';
import { protect } from '../middleware/auth';

const router = express.Router();

router.post('/analyze-meal', protect, analyzeMeal);
router.post('/suggest-meals', protect, getSuggestions);
router.post('/chat', protect, chat);

export default router;
