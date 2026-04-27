import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Activity, Target, Ruler, Weight } from 'lucide-react';
import '../styles/Profile.css';

const Profile = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const details = [
    { icon: User, label: 'Age', value: `${user?.age} years` },
    { icon: Ruler, label: 'Height', value: `${user?.height} cm` },
    { icon: Weight, label: 'Weight', value: `${user?.weight} kg` },
    { icon: Target, label: 'Goal', value: user?.goal },
    { icon: Activity, label: 'Activity', value: user?.activityLevel.replace('_', ' ') },
  ];

  return (
    <div className="profile-container">
      <div className="glass-card profile-card">
        <div className="profile-header">
          <div className="avatar-placeholder">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <h2>{user?.name || 'Loading...'}</h2>
          <p>{user?.email || ''}</p>
        </div>

        <div className="profile-stats">
          <div className="p-stat">
            <span className="p-val">{user?.dailyCalorieTarget}</span>
            <span className="p-lab">Daily Target</span>
          </div>
          <div className="p-stat">
            <span className="p-val">{user?.streak || 0}</span>
            <span className="p-lab">Day Streak</span>
          </div>
        </div>

        <div className="details-grid">
          {details.map((detail, i) => {
            const Icon = detail.icon;
            return (
              <div key={i} className="detail-item">
                <div className="detail-icon"><Icon size={18} /></div>
                <div className="detail-info">
                  <span className="detail-label">{detail.label}</span>
                  <span className="detail-value">{detail.value}</span>
                </div>
              </div>
            );
          })}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
