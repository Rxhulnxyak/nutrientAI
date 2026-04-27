const mongoose = require('mongoose');
require('dotenv').config();

const FoodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  emoji: { type: String, required: true },
  category: { type: String, required: true },
  cuisine: { type: String, required: true },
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
  isCustom: { type: Boolean, default: false }
}, { timestamps: true });

const Food = mongoose.model('Food', FoodSchema);

const indianFoods = [
  {
    name: 'Idli (2 pcs)', emoji: '🫓', category: 'breakfast', cuisine: 'indian',
    perServing: { quantity: 100, unit: 'g', calories: 130, protein: 4, carbs: 26, fats: 1, fiber: 2, sugar: 0, sodium: 150 },
    healthScore: 4.5, tags: ['low-fat', 'vegetarian', 'steamed'], isCustom: false
  },
  {
    name: 'Masala Dosa', emoji: '🫔', category: 'breakfast', cuisine: 'indian',
    perServing: { quantity: 200, unit: 'g', calories: 280, protein: 6, carbs: 45, fats: 8, fiber: 3, sugar: 0, sodium: 400 },
    healthScore: 3.8, tags: ['vegetarian', 'crispy'], isCustom: false
  },
  {
    name: 'Upma', emoji: '🍲', category: 'breakfast', cuisine: 'indian',
    perServing: { quantity: 150, unit: 'g', calories: 180, protein: 5, carbs: 30, fats: 5, fiber: 4, sugar: 0, sodium: 300 },
    healthScore: 4.0, tags: ['vegetarian', 'high-fiber'], isCustom: false
  },
  {
    name: 'Poha', emoji: '🍚', category: 'breakfast', cuisine: 'indian',
    perServing: { quantity: 150, unit: 'g', calories: 165, protein: 4, carbs: 32, fats: 3, fiber: 2, sugar: 0, sodium: 250 },
    healthScore: 4.2, tags: ['vegetarian', 'light'], isCustom: false
  },
  {
    name: 'Dal tadka', emoji: '🥘', category: 'lunch', cuisine: 'indian',
    perServing: { quantity: 150, unit: 'g', calories: 150, protein: 9, carbs: 22, fats: 4, fiber: 6, sugar: 0, sodium: 350 },
    healthScore: 4.8, tags: ['high-protein', 'vegetarian'], isCustom: false
  },
  {
    name: 'Paneer butter masala', emoji: '🧀', category: 'dinner', cuisine: 'indian',
    perServing: { quantity: 200, unit: 'g', calories: 320, protein: 18, carbs: 12, fats: 22, fiber: 1, sugar: 4, sodium: 600 },
    healthScore: 3.2, tags: ['vegetarian', 'rich'], isCustom: false
  },
  {
    name: 'Roti', emoji: '🫓', category: 'lunch', cuisine: 'indian',
    perServing: { quantity: 30, unit: 'g', calories: 80, protein: 3, carbs: 15, fats: 1, fiber: 2, sugar: 0, sodium: 50 },
    healthScore: 4.2, tags: ['vegetarian', 'whole-wheat'], isCustom: false
  },
  {
    name: 'Steamed rice', emoji: '🍚', category: 'lunch', cuisine: 'indian',
    perServing: { quantity: 150, unit: 'g', calories: 195, protein: 4, carbs: 43, fats: 0, fiber: 1, sugar: 0, sodium: 5 },
    healthScore: 3.5, tags: ['vegetarian', 'gluten-free'], isCustom: false
  },
  {
    name: 'Boiled egg', emoji: '🥚', category: 'snack', cuisine: 'continental',
    perServing: { quantity: 50, unit: 'g', calories: 78, protein: 6, carbs: 1, fats: 5, fiber: 0, sugar: 0, sodium: 62 },
    healthScore: 4.9, tags: ['high-protein', 'keto'], isCustom: false
  },
  {
    name: 'Grilled chicken', emoji: '🍗', category: 'dinner', cuisine: 'continental',
    perServing: { quantity: 150, unit: 'g', calories: 248, protein: 46, carbs: 0, fats: 6, fiber: 0, sugar: 0, sodium: 120 },
    healthScore: 4.8, tags: ['high-protein', 'low-carb'], isCustom: false
  }
];

const seedDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/nutrition-ai';
    console.log('Connecting to:', uri);
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    await Food.deleteMany({ isCustom: false });
    await Food.insertMany(indianFoods);
    console.log('Database Seeded!');
    process.exit();
  } catch (err) {
    console.log('Seeding error:', err);
    process.exit(1);
  }
};

seedDB();
