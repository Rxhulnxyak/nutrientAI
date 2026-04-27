import mongoose, { Schema, Document } from 'mongoose';

export interface IHabitLog {
  date: string; // 'YYYY-MM-DD'
  completed: boolean;
}

export interface IHabitItem {
  habitId: 'water' | 'veggies' | 'no_junk' | 'log_meals' | 'exercise' | 'sleep';
  name: string;
  icon: string;
  dailyLog: IHabitLog[];
  currentStreak: number;
  longestStreak: number;
}

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId;
  month: string; // 'YYYY-MM'
  habits: IHabitItem[];
}

const HabitSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  month: { type: String, required: true },
  habits: [{
    habitId: { type: String, enum: ['water', 'veggies', 'no_junk', 'log_meals', 'exercise', 'sleep'], required: true },
    name: { type: String, required: true },
    icon: { type: String, required: true },
    dailyLog: [{
      date: { type: String, required: true },
      completed: { type: Boolean, default: false }
    }],
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 }
  }]
}, { timestamps: true });

export default mongoose.model<IHabit>('Habit', HabitSchema);
