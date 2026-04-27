export const calculateBMR = (
  gender: 'male' | 'female' | 'other',
  weight: number,
  height: number,
  age: number
): number => {
  if (gender === 'male' || gender === 'other') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
};

export const getActivityMultiplier = (
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
): number => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  return multipliers[activityLevel];
};

export const calculateDailyTarget = (
  bmr: number,
  multiplier: number,
  goal: 'lose' | 'maintain' | 'gain'
): number => {
  const tdee = bmr * multiplier;
  if (goal === 'lose') return Math.round(tdee - 500);
  if (goal === 'gain') return Math.round(tdee + 300);
  return Math.round(tdee);
};

export const calculateHealthScore = (nutrition: {
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  calories: number;
}): number => {
  // Simple heuristic for health score 1-5
  // High protein, high fiber, balanced macros = higher score
  const { protein, carbs, fats, fiber, calories } = nutrition;
  if (calories === 0) return 0;

  let score = 3; // base score

  // Protein ratio (ideal 20-30% of calories)
  const proteinCals = protein * 4;
  const proteinRatio = proteinCals / calories;
  if (proteinRatio > 0.2) score += 0.5;

  // Fiber (ideal > 3g per 100 calories)
  const fiberDensity = (fiber / calories) * 100;
  if (fiberDensity > 3) score += 1;

  // Sugar/Saturated fats would decrease score but we don't have enough data in simple schema
  // For now, keep it simple

  return Math.min(5, Math.max(1, score));
};
