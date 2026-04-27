import { Request, Response } from 'express';
import FoodLog from '../models/FoodLog';
import Habit from '../models/Habit';
import mongoose from 'mongoose';

export const getUserStats = async (req: Request, res: Response) => {
  const userId = (req as any).user._id;

  try {
    const logs = await FoodLog.find({ userId });
    const totalLogs = logs.length;
    const avgCalories = logs.reduce((acc, log) => acc + log.totals.calories, 0) / (totalLogs || 1);
    
    res.json({
      totalLogs,
      avgCalories: Math.round(avgCalories),
      streak: (req as any).user.streak || 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getWeeklyAnalytics = async (req: Request, res: Response) => {
  const userId = (req as any).user._id;
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  try {
    const logs = await FoodLog.find({
      userId,
      date: { $gte: sevenDaysAgo.toISOString().split('T')[0] }
    }).sort({ date: 1 });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getHabitStats = async (req: Request, res: Response) => {
  const userId = (req as any).user._id;

  try {
    const habitDocs = await Habit.find({ userId });
    // Aggregated stats could go here
    res.json(habitDocs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
