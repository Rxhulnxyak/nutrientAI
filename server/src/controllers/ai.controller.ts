import { Request, Response } from 'express';
import { analyzeMealDescription, suggestMeals, chatResponse } from '../services/gemini.service';

export const analyzeMeal = async (req: Request, res: Response) => {
  try {
    const { text } = req.body;
    const result = await analyzeMealDescription(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'AI Error', error });
  }
};

export const getSuggestions = async (req: Request, res: Response) => {
  try {
    const { remainingCalories, preferences, cuisine } = req.body;
    const result = await suggestMeals(remainingCalories, preferences, cuisine);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'AI Error', error });
  }
};

export const chat = async (req: Request, res: Response) => {
  try {
    const { message, context } = req.body;
    const result = await chatResponse(message, context);
    res.json({ response: result });
  } catch (error) {
    res.status(500).json({ message: 'AI Error', error });
  }
};
