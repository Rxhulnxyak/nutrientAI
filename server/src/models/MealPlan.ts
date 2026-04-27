import mongoose, { Schema, Document } from 'mongoose';

export interface IPlannedMeal {
  foodId: mongoose.Types.ObjectId;
  foodName: string;
  emoji: string;
  quantity: number;
  unit: string;
  calories: number;
}

export interface IMealPlan extends Document {
  userId: mongoose.Types.ObjectId;
  weekStartDate: string; // 'YYYY-MM-DD' Monday
  days: {
    date: string;
    dayName: string;
    meals: {
      breakfast: IPlannedMeal[];
      lunch: IPlannedMeal[];
      dinner: IPlannedMeal[];
      snack: IPlannedMeal[];
    };
    totalCalories: number;
  }[];
  generatedByAI: boolean;
  createdAt: Date;
}

const PlannedMealSchema = new Schema({
  foodId: { type: Schema.Types.ObjectId, ref: 'Food', required: true },
  foodName: { type: String, required: true },
  emoji: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  calories: { type: Number, required: true }
});

const MealPlanSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  weekStartDate: { type: String, required: true },
  days: [{
    date: { type: String, required: true },
    dayName: { type: String, required: true },
    meals: {
      breakfast: [PlannedMealSchema],
      lunch: [PlannedMealSchema],
      dinner: [PlannedMealSchema],
      snack: [PlannedMealSchema]
    },
    totalCalories: { type: Number, required: true }
  }],
  generatedByAI: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model<IMealPlan>('MealPlan', MealPlanSchema);
