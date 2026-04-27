import { Request, Response } from 'express';
import FoodLog, { IFoodLog, ILogEntry } from '../models/FoodLog';
import Food from '../models/Food';

export const getLogByDate = async (req: Request, res: Response) => {
  const date = req.params.date as string;
  const userId = (req as any).user._id;

  try {
    let log = await FoodLog.findOne({ userId, date });
    if (!log) {
      log = await FoodLog.create({
        userId,
        date,
        meals: { breakfast: [], lunch: [], dinner: [], snack: [] },
        totals: { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0, water: 0 }
      });
    }
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const addMealEntry = async (req: Request, res: Response) => {
  const date = req.params.date as string;
  const mealType = req.params.mealType as string;
  const { foodId, quantity } = req.body;
  const userId = (req as any).user._id;

  try {
    const food = await Food.findById(foodId);
    if (!food) return res.status(404).json({ message: 'Food not found' });

    const ratio = quantity / food.perServing.quantity;
    const entry: ILogEntry = {
      foodId: food._id,
      foodName: food.name,
      emoji: food.emoji,
      quantity,
      unit: food.perServing.unit,
      calories: Math.round(food.perServing.calories * ratio),
      protein: Math.round(food.perServing.protein * ratio),
      carbs: Math.round(food.perServing.carbs * ratio),
      fats: Math.round(food.perServing.fats * ratio),
      fiber: Math.round(food.perServing.fiber * ratio),
      loggedAt: new Date()
    };

    const log = await FoodLog.findOne({ userId, date });
    if (!log) return res.status(404).json({ message: 'Log not found' });

    (log.meals as any)[mealType as string].push(entry);

    // Update totals
    log.totals.calories += entry.calories;
    log.totals.protein += entry.protein;
    log.totals.carbs += entry.carbs;
    log.totals.fats += entry.fats;
    log.totals.fiber += entry.fiber;

    await log.save();
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteMealEntry = async (req: Request, res: Response) => {
  const date = req.params.date as string;
  const mealType = req.params.mealType as string;
  const entryId = req.params.entryId as string;
  const userId = (req as any).user._id;

  try {
    const log = await FoodLog.findOne({ userId, date });
    if (!log) return res.status(404).json({ message: 'Log not found' });

    const meal = (log.meals as any)[mealType as string];
    const entryIndex = meal.findIndex((e: any) => e._id.toString() === entryId);
    if (entryIndex === -1) return res.status(404).json({ message: 'Entry not found' });

    const entry = meal[entryIndex];
    log.totals.calories -= entry.calories;
    log.totals.protein -= entry.protein;
    log.totals.carbs -= entry.carbs;
    log.totals.fats -= entry.fats;
    log.totals.fiber -= entry.fiber;

    meal.splice(entryIndex, 1);
    await log.save();
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateWater = async (req: Request, res: Response) => {
  const date = req.params.date as string;
  const { water } = req.body;
  const userId = (req as any).user._id;

  try {
    const log = await FoodLog.findOneAndUpdate(
      { userId, date },
      { 'totals.water': water },
      { new: true, upsert: true }
    );
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
