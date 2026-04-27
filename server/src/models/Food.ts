import mongoose, { Schema, Document } from 'mongoose';

export interface IFood extends Document {
  name: string;
  nameHindi?: string;
  emoji: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'drink';
  cuisine: 'indian' | 'continental' | 'chinese' | 'other';
  perServing: {
    quantity: number;
    unit: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
    sugar: number;
    sodium: number;
  };
  healthScore: number;
  tags: string[];
  image?: string;
  isCustom: boolean;
  createdBy?: mongoose.Types.ObjectId;
}

const FoodSchema: Schema = new Schema({
  name: { type: String, required: true },
  nameHindi: { type: String },
  emoji: { type: String, required: true },
  category: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack', 'drink'], required: true },
  cuisine: { type: String, enum: ['indian', 'continental', 'chinese', 'other'], required: true },
  perServing: {
    quantity: { type: Number, required: true },
    unit: { type: String, required: true },
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fats: { type: Number, required: true },
    fiber: { type: Number, required: true },
    sugar: { type: Number, required: true },
    sodium: { type: Number, required: true }
  },
  healthScore: { type: Number, required: true },
  tags: [{ type: String }],
  image: { type: String },
  isCustom: { type: Boolean, default: false },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model<IFood>('Food', FoodSchema);
