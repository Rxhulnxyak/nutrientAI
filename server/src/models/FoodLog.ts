import mongoose, { Schema, Document } from 'mongoose';

export interface ILogEntry {
  foodId: mongoose.Types.ObjectId;
  foodName: string;
  emoji: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  loggedAt: Date;
}

export interface IFoodLog extends Document {
  userId: mongoose.Types.ObjectId;
  date: string; // 'YYYY-MM-DD'
  meals: {
    breakfast: ILogEntry[];
    lunch: ILogEntry[];
    dinner: ILogEntry[];
    snack: ILogEntry[];
  };
  totals: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
    water: number;
  };
  healthScore: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LogEntrySchema = new Schema({
  foodId: { type: Schema.Types.ObjectId, ref: 'Food', required: true },
  foodName: { type: String, required: true },
  emoji: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fats: { type: Number, required: true },
  fiber: { type: Number, required: true },
  loggedAt: { type: Date, default: Date.now }
});

const FoodLogSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  meals: {
    breakfast: [LogEntrySchema],
    lunch: [LogEntrySchema],
    dinner: [LogEntrySchema],
    snack: [LogEntrySchema]
  },
  totals: {
    calories: { type: Number, default: 0 },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fats: { type: Number, default: 0 },
    fiber: { type: Number, default: 0 },
    water: { type: Number, default: 0 }
  },
  healthScore: { type: Number, default: 0 },
  notes: { type: String }
}, { timestamps: true });

export default mongoose.model<IFoodLog>('FoodLog', FoodLogSchema);
