import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const analyzeMealDescription = async (text: string) => {
  const prompt = `
    You are a certified nutritionist AI. Analyze the following meal description and return the estimated nutritional values in JSON format.
    Meal: "${text}"
    
    Return only a JSON object with:
    {
      "calories": number,
      "protein": number,
      "carbs": number,
      "fats": number,
      "confidence": number (0-1)
    }
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const jsonText = response.text().replace(/```json|```/g, "").trim();
  return JSON.parse(jsonText);
};

export const suggestMeals = async (remainingCalories: number, preferences: string[], cuisine: string) => {
  const prompt = `
    You are a certified nutritionist AI. Suggest 3 meals for a user who has ${remainingCalories} calories remaining.
    Preferences: ${preferences.join(", ")}
    Cuisine: ${cuisine}
    
    Return only a JSON array of objects with:
    [
      {
        "name": string,
        "emoji": string,
        "calories": number,
        "protein": number,
        "carbs": number,
        "fats": number,
        "reason": string
      }
    ]
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const jsonText = response.text().replace(/```json|```/g, "").trim();
  return JSON.parse(jsonText);
};

export const chatResponse = async (message: string, userContext: any) => {
  const prompt = `
    You are a certified nutritionist AI. Provide a helpful response to the user.
    User Context: ${JSON.stringify(userContext)}
    User Message: "${message}"
    
    Be professional, encouraging, and science-based.
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};
