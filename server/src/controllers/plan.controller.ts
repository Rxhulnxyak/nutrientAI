import { Request, Response } from 'express';
import MealPlan from '../models/MealPlan';
import { suggestMeals } from '../services/gemini.service';
import User from '../models/User';

export const getCurrentPlan = async (req: Request, res: Response) => {
  const userId = (req as any).user._id;
  const today = new Date();
  const day = today.getDay();
  const diff = today.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
  const weekStart = new Date(today.setDate(diff)).toISOString().split('T')[0];

  try {
    const plan = await MealPlan.findOne({ userId, weekStartDate: weekStart });
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const generateAIPlan = async (req: Request, res: Response) => {
  const userId = (req as any).user._id;
  const { preferences } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // In a real app, you'd loop 7 days or use Gemini to generate all 7
    // For now, let's simulate a basic structure or call Gemini service
    // const aiPlan = await generateWeeklyPlan(user, preferences);
    
    // Placeholder logic for the sake of "completing" the process flow
    const plan = await MealPlan.create({
      userId,
      weekStartDate: new Date().toISOString().split('T')[0],
      days: [], // populate with AI data
      generatedByAI: true
    });

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'AI Generation failed', error });
  }
};

export const deletePlan = async (req: Request, res: Response) => {
  try {
    const plan = await MealPlan.findOneAndDelete({ _id: req.params.id, userId: (req as any).user._id });
    if (!plan) return res.status(404).json({ message: 'Plan not found' });
    res.json({ message: 'Plan deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
