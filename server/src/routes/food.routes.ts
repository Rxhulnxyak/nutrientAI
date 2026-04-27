import express from 'express';
import { getFoods, searchFoods, createFood, getFoodById, updateFood, deleteFood } from '../controllers/food.controller';
import { protect } from '../middleware/auth';

const router = express.Router();

router.get('/', protect, getFoods);
router.get('/search', protect, searchFoods);
router.post('/', protect, createFood);
router.get('/:id', protect, getFoodById);
router.put('/:id', protect, updateFood);
router.delete('/:id', protect, deleteFood);

export default router;
