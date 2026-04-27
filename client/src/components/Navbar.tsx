import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Utensils, BarChart2, Calendar, CheckSquare, MessageSquare, User } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dash' },
    { path: '/log', icon: Utensils, label: 'Log' },
    { path: '/analytics', icon: BarChart2, label: 'Stats' },
    { path: '/planner', icon: Calendar, label: 'Plan' },
    { path: '/habits', icon: CheckSquare, label: 'Habits' },
    { path: '/chat', icon: MessageSquare, label: 'AI' },
    { path: '/profile', icon: User, label: 'Me' },
  ];

  return (
    <nav className="navbar glass-card">
      <div className="nav-logo">
        <span className="logo-icon">🌿</span>
        <span className="logo-text">NutriAI</span>
      </div>
      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span className="nav-label">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
