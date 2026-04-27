import { Request, Response } from 'express';
import Food from '../models/Food';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: 1,
  retryStrategy: (times) => null // disable retries if connection fails
});

redis.on('error', (err) => {
  console.log('Redis connection error. Proceeding without cache.');
});

export const getFoods = async (req: Request, res: Response) => {
  try {
    const { category, cuisine, search, page = 1, limit = 10 } = req.query;
    const query: any = {};

    if (category) query.category = category;
    if (cuisine) query.cuisine = cuisine;
    if (search) query.name = { $regex: search, $options: 'i' };

    const foods = await Food.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ name: 1 });

    const total = await Food.countDocuments(query);

    res.json({
      foods,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const searchFoods = async (req: Request, res: Response) => {
  const q = req.query.q as string;
  if (!q) return res.status(400).json({ message: 'Query required' });

  const cacheKey = `food:search:${q}`;
  let cached;
  try {
    cached = await redis.get(cacheKey);
  } catch (err) {
    console.error('Redis error:', err);
  }
  if (cached) return res.json(JSON.parse(cached));

  try {
    const foods = await Food.find({ name: { $regex: q || '', $options: 'i' } }).limit(20);
    try {
      await redis.set(cacheKey, JSON.stringify(foods), 'EX', 600);
    } catch (err) {
      console.error('Redis error:', err);
    }
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createFood = async (req: Request, res: Response) => {
  try {
    const food = await Food.create({
      ...req.body,
      isCustom: true,
      createdBy: (req as any).user._id
    });
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getFoodById = async (req: Request, res: Response) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateFood = async (req: Request, res: Response) => {
  try {
    const food = await Food.findOneAndUpdate(
      { _id: req.params.id, createdBy: (req as any).user._id },
      req.body,
      { new: true }
    );
    if (!food) return res.status(404).json({ message: 'Food not found or unauthorized' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteFood = async (req: Request, res: Response) => {
  try {
    const food = await Food.findOneAndDelete({ _id: req.params.id, createdBy: (req as any).user._id });
    if (!food) return res.status(404).json({ message: 'Food not found or unauthorized' });
    res.json({ message: 'Food deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
