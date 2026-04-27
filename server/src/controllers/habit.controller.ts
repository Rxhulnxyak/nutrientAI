import { Request, Response } from 'express';
import Habit from '../models/Habit';

export const getCurrentHabits = async (req: Request, res: Response) => {
  const userId = (req as any).user._id;
  const month = new Date().toISOString().slice(0, 7); // 'YYYY-MM'

  try {
    let habitDoc = await Habit.findOne({ userId, month });
    if (!habitDoc) {
      habitDoc = await Habit.create({
        userId,
        month,
        habits: [
          { habitId: 'water', name: 'Drink Water', icon: '💧', dailyLog: [], currentStreak: 0, longestStreak: 0 },
          { habitId: 'veggies', name: 'Eat Veggies', icon: '🥦', dailyLog: [], currentStreak: 0, longestStreak: 0 },
          { habitId: 'no_junk', name: 'No Junk Food', icon: '🚫', dailyLog: [], currentStreak: 0, longestStreak: 0 },
          { habitId: 'log_meals', name: 'Log All Meals', icon: '📝', dailyLog: [], currentStreak: 0, longestStreak: 0 },
          { habitId: 'exercise', name: 'Exercise', icon: '🏃', dailyLog: [], currentStreak: 0, longestStreak: 0 },
          { habitId: 'sleep', name: '7h Sleep', icon: '😴', dailyLog: [], currentStreak: 0, longestStreak: 0 }
        ]
      });
    }
    res.json(habitDoc);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const toggleHabit = async (req: Request, res: Response) => {
  const { habitId } = req.params;
  const { date } = req.body; // 'YYYY-MM-DD'
  const userId = (req as any).user._id;
  const month = date.slice(0, 7);

  try {
    const habitDoc = await Habit.findOne({ userId, month });
    if (!habitDoc) return res.status(404).json({ message: 'Habit log not found' });

    const habit = habitDoc.habits.find(h => h.habitId === habitId);
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    const logIndex = habit.dailyLog.findIndex(l => l.date === date);
    if (logIndex > -1) {
      habit.dailyLog[logIndex].completed = !habit.dailyLog[logIndex].completed;
    } else {
      habit.dailyLog.push({ date, completed: true });
    }

    // Recalculate streak (simplified logic)
    let currentStreak = 0;
    const sortedLogs = habit.dailyLog.sort((a, b) => b.date.localeCompare(a.date));
    for (const log of sortedLogs) {
      if (log.completed) currentStreak++;
      else break;
    }
    habit.currentStreak = currentStreak;
    if (currentStreak > habit.longestStreak) habit.longestStreak = currentStreak;

    await habitDoc.save();
    res.json(habitDoc);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
