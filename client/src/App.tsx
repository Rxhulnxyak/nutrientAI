import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { store, type RootState } from './store';
import './styles/global.css';

// Pages
import Dashboard from './pages/Dashboard';
import LogFood from './pages/LogFood';
import Analytics from './pages/Analytics';
import MealPlanner from './pages/MealPlanner';
import Habits from './pages/Habits';
import AIChat from './pages/AIChat';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';

// Components
import Navbar from './components/Navbar';

// Hooks
import { useSocket } from './hooks/useSocket';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { token } = useSelector((state: RootState) => state.auth);
  if (!token) return <Navigate to="/login" />;
  return (
    <>
      <Navbar />
      <div style={{ padding: '24px', paddingTop: '100px', maxWidth: '1200px', margin: '0 auto' }}>
        {children}
      </div>
    </>
  );
};

function App() {
  useSocket();
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/log" element={<ProtectedRoute><LogFood /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/planner" element={<ProtectedRoute><MealPlanner /></ProtectedRoute>} />
        <Route path="/habits" element={<ProtectedRoute><Habits /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><AIChat /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
