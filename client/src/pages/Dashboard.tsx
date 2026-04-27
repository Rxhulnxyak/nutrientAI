import { motion } from 'framer-motion';
import { useGetMeQuery, useGetLogQuery } from '../store/apiSlice';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const today = new Date().toISOString().split('T')[0];
  const { data: log, isLoading } = useGetLogQuery(today);

  if (isLoading) return <div>Loading...</div>;

  const stats = [
    { label: 'Calories', value: log?.totals?.calories || 0, target: user?.dailyCalorieTarget || 2000, unit: 'kcal' },
    { label: 'Protein', value: log?.totals?.protein || 0, target: 150, unit: 'g' },
    { label: 'Carbs', value: log?.totals?.carbs || 0, target: 250, unit: 'g' },
    { label: 'Fats', value: log?.totals?.fats || 0, target: 70, unit: 'g' },
  ];

  const macroData = [
    { name: 'Protein', value: log?.totals?.protein || 0 },
    { name: 'Carbs', value: log?.totals?.carbs || 0 },
    { name: 'Fats', value: log?.totals?.fats || 0 },
  ];

  const percentage = Math.min(100, (log?.totals?.calories / (user?.dailyCalorieTarget || 2000)) * 100) || 0;

  return (
    <div className="dashboard-container">
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-header"
      >
        <h1>Good morning, {user?.name?.split(' ')[0] || 'User'}!</h1>
        <p>You're <span>{Math.round(percentage)}%</span> of the way to your daily goal.</p>
      </motion.header>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card stat-card"
          >
            <span className="stat-label">{stat.label}</span>
            <div className="stat-main">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-unit">{stat.unit}</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${Math.min(100, (stat.value / stat.target) * 100)}%` }}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="dashboard-row">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card main-ring-card"
        >
          <h3>Daily Progress</h3>
          <div className="ring-container">
            <svg viewBox="0 0 100 100" className="calorie-ring">
              <circle className="ring-bg" cx="50" cy="50" r="45" />
              <motion.circle 
                className="ring-progress" 
                cx="50" cy="50" r="45" 
                initial={{ strokeDashoffset: 283 }}
                animate={{ strokeDashoffset: 283 - (283 * percentage) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="ring-text">
              <span className="ring-kcal">{log?.totals?.calories || 0}</span>
              <span className="ring-label">of {user?.dailyCalorieTarget || 2000} kcal</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card chart-card"
        >
          <h3>Macro Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={macroData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
              <Bar dataKey="value" fill="url(#macroGradient)" radius={[0, 10, 10, 0]} />
              <defs>
                <linearGradient id="macroGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="dashboard-row water-row">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card water-card"
        >
          <div className="water-header">
            <h3>Hydration</h3>
            <span className="water-stats">{log?.water || 0} / 3000 ml</span>
          </div>
          <div className="water-visual">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className={`water-drop ${i < (log?.water / 375) ? 'active' : ''}`}
              >💧</div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card ai-insight-card pulse"
      >
        <div className="ai-icon">✨</div>
        <div className="ai-content">
          <h4>AI Insight</h4>
          <p>You're doing great on protein today! Try adding some fiber-rich veggies to your dinner to hit your goal.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
