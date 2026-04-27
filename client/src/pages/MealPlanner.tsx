import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Sparkles } from 'lucide-react';
import { useGetPlanQuery, useGeneratePlanMutation } from '../store/apiSlice';
import '../styles/MealPlanner.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const mealSlots = ['breakfast', 'lunch', 'dinner'];

const MealPlanner = () => {
  const { data: plan, isLoading } = useGetPlanQuery({});
  const [generatePlan, { isLoading: isGenerating }] = useGeneratePlanMutation();

  const handleGenerate = async () => {
    try {
      await generatePlan({ preferences: ['high protein', 'low carb'] }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="planner-container">
      <div className="planner-header">
        <h1>Weekly Meal Planner</h1>
        <button 
          className="btn-ai pulse" 
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          <Sparkles size={18} />
          {isGenerating ? 'Generating...' : 'Generate AI Plan'}
        </button>
      </div>

      <div className="planner-grid">
        {days.map((day, i) => {
          const dayPlan = plan?.days?.[i];
          return (
            <motion.div 
              key={day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="day-column"
            >
              <div className="day-header">
                <span className="day-name">{day}</span>
                <span className="day-date">{dayPlan?.date || `Apr ${21 + i}`}</span>
              </div>
              
              <div className="slots-list">
                {mealSlots.map(slot => {
                  const meals = dayPlan?.meals?.[slot as keyof typeof dayPlan.meals] || [];
                  return (
                    <div key={slot} className="meal-slot glass-card">
                      <span className="slot-label">{slot}</span>
                      <div className="slot-content">
                        {meals.length > 0 ? (
                          meals.map((meal: any) => (
                            <div key={meal.foodId} className="planned-meal">
                              <span>{meal.emoji} {meal.foodName}</span>
                              <span className="kcal">{meal.calories} kcal</span>
                            </div>
                          ))
                        ) : (
                          <div className="empty">
                            <Plus size={16} />
                            <span>Add Meal</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="day-footer">
                <span>{dayPlan?.totalCalories || 0} kcal</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MealPlanner;
