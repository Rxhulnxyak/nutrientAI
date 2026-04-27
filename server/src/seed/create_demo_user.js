const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: 'd:/AMD/server/.env' });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: Number,
  gender: String,
  weight: Number,
  height: Number,
  goal: String,
  activityLevel: String,
  dailyCalorieTarget: Number,
  macros: { protein: Number, carbs: Number, fats: Number },
  streak: { type: Number, default: 0 }
});

const User = mongoose.model('User', UserSchema);

const createDemoUser = async () => {
  try {
    const uri = process.env.MONGO_URI;
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const demoUser = {
      name: 'Demo User',
      email: 'demo@example.com',
      password: hashedPassword,
      age: 25,
      gender: 'male',
      weight: 75,
      height: 175,
      goal: 'maintenance',
      activityLevel: 'moderate',
      dailyCalorieTarget: 2200,
      macros: { protein: 150, carbs: 250, fats: 70 }
    };

    await User.findOneAndUpdate(
      { email: demoUser.email },
      demoUser,
      { upsert: true, new: true }
    );

    console.log('Demo user created: demo@example.com / password123');
    process.exit();
  } catch (err) {
    console.error('Error creating demo user:', err);
    process.exit(1);
  }
};

createDemoUser();
