import { motion } from 'framer-motion';
import { useGetHabitsQuery, useToggleHabitMutation } from '../store/apiSlice';
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts';
import { Flame, Droplets, Leaf, Ban, ClipboardList, Dumbbell, Moon } from 'lucide-react';
import '../styles/Habits.css';

const habitIcons: any = {
  water: Droplets,
  veggies: Leaf,
  no_junk: Ban,
  log_meals: ClipboardList,
  exercise: Dumbbell,
  sleep: Moon
};

const Habits = () => {
  const { data: habitDoc, isLoading } = useGetHabitsQuery({});
  const [toggleHabit] = useToggleHabitMutation();
  const today = new Date().toISOString().split('T')[0];

  if (isLoading) return <div>Loading...</div>;

  const completionRate = habitDoc?.habits ? 
    (habitDoc.habits.reduce((acc: number, h: any) => 
      acc + (h.dailyLog.find((l: any) => l.date === today)?.completed ? 1 : 0), 0) / habitDoc.habits.length) * 100 
    : 0;

  const chartData = [{ name: 'Score', value: completionRate, fill: 'var(--primary)' }];

  return (
    <div className="habits-container">
      <div className="habits-header glass-card">
        <div className="score-section">
          <div className="chart-wrapper">
            <ResponsiveContainer width={150} height={150}>
              <RadialBarChart innerRadius="80%" outerRadius="100%" data={chartData} startAngle={90} endAngle={90 + (3.6 * completionRate)}>
                <RadialBar dataKey="value" cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="score-text">
              <span className="score-percent">{Math.round(completionRate)}%</span>
              <span className="score-label">Today</span>
            </div>
          </div>
          <div className="header-info">
            <h2>Daily Habits</h2>
            <p>Consistency is the key to progress. Keep it up!</p>
          </div>
        </div>
      </div>

      <div className="habits-list">
        {habitDoc?.habits.map((habit: any, i: number) => {
          const Icon = habitIcons[habit.habitId];
          const isDoneToday = habit.dailyLog.find((l: any) => l.date === today)?.completed;
          
          return (
            <motion.div 
              key={habit.habitId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card habit-row"
            >
              <div className="habit-icon-box">
                <Icon size={24} />
              </div>
              <div className="habit-info">
                <h4>{habit.name}</h4>
                <div className="streak-badge">
                  <Flame size={14} />
                  <span>{habit.currentStreak} day streak</span>
                </div>
              </div>
              <div className="habit-history">
                {[...Array(7)].map((_, j) => (
                  <div key={j} className={`history-dot ${j === 6 && isDoneToday ? 'active' : ''}`}></div>
                ))}
              </div>
              <button 
                className={`toggle-btn ${isDoneToday ? 'done' : ''}`}
                onClick={() => toggleHabit({ habitId: habit.habitId, date: today })}
              >
                {isDoneToday ? 'Done' : 'Mark Done'}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Habits;
