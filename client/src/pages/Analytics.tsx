import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { useGetWeeklyAnalyticsQuery } from '../store/apiSlice';
import '../styles/Analytics.css';

const COLORS = ['#4ade80', '#22d3ee', '#fb923c', '#f87171'];

const Analytics = () => {
  const today = new Date().toISOString().split('T')[0];
  const { data: weeklyLogs, isLoading } = useGetWeeklyAnalyticsQuery({});

  if (isLoading) return <div>Loading...</div>;

  const trendData = weeklyLogs?.map((log: any) => ({
    date: log.date.split('-').slice(1).join('/'),
    calories: log.totals.calories
  })) || [];

  const latestLog = weeklyLogs?.[weeklyLogs.length - 1];

  const macroData = [
    { name: 'Protein', value: latestLog?.totals?.protein || 0 },
    { name: 'Carbs', value: latestLog?.totals?.carbs || 0 },
    { name: 'Fats', value: latestLog?.totals?.fats || 0 },
  ];

  const topFoods = [
    { name: 'Idli', count: 12 },
    { name: 'Oats', count: 8 },
    { name: 'Chicken', count: 7 },
    { name: 'Egg', count: 5 },
    { name: 'Roti', count: 4 },
  ];

  return (
    <div className="analytics-container">
      <div className="analytics-grid">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card full-width trend-card"
        >
          <h3>Calorie Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="calories" stroke="var(--primary)" strokeWidth={4} dot={{ r: 6, fill: 'var(--primary)' }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card pie-card"
        >
          <h3>Macro Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={macroData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {macroData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {macroData.map((m, i) => (
              <div key={m.name} className="legend-item">
                <span className="dot" style={{ backgroundColor: COLORS[i] }}></span>
                <span>{m.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card top-foods-card"
        >
          <h3>Most Eaten Foods</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topFoods} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
              <Tooltip />
              <Bar dataKey="count" fill="var(--secondary)" radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
